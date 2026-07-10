"""每月检查已收录仓库的重要变化，并同步网站项目内容。"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
from datetime import datetime, timedelta, timezone
from pathlib import Path

from update_hot_projects import (
    generate_project,
    get_readme,
    github_json,
    load_auto_projects,
    resolve_ai_provider,
)


ROOT = Path(__file__).resolve().parents[1]
APP_FILE = ROOT / "app.js"
UPDATES_FILE = ROOT / "data" / "project-updates.js"
STATE_FILE = ROOT / "data" / "project-update-state.json"
CONTENT_FIELDS = {
    "name", "tagline", "summary", "difficulty", "time", "audience", "needs",
    "whatItDoes", "ceiling", "useCases", "dailyExamples", "setupOverview", "steps",
    "success", "next", "troubleshooting", "stars", "language",
}
MANIFEST_NAMES = {
    "package.json", "pyproject.toml", "requirements.txt", "setup.py", "setup.cfg",
    "cargo.toml", "go.mod", "pom.xml", "build.gradle", "dockerfile", "compose.yml",
    "docker-compose.yml",
}
JST = timezone(timedelta(hours=9), "JST")


def load_state() -> dict:
    if not STATE_FILE.exists():
        return {}
    return json.loads(STATE_FILE.read_text(encoding="utf-8"))


def load_updates() -> dict:
    if not UPDATES_FILE.exists():
        return {}
    content = UPDATES_FILE.read_text(encoding="utf-8")
    match = re.search(r"window\.PROJECT_UPDATES\s*=\s*(\{.*\});\s*$", content, re.S)
    if not match:
        raise RuntimeError("data/project-updates.js 格式不正确。")
    return json.loads(match.group(1))


def save_files(state: dict, updates: dict) -> None:
    now = datetime.now(JST).strftime("%Y-%m-%d %H:%M JST")
    STATE_FILE.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    body = (
        "// 此文件由每月维护任务更新，用来覆盖发生重要变化的项目内容。\n"
        f"window.PROJECT_UPDATES_UPDATED_AT = {json.dumps(now, ensure_ascii=False)};\n"
        "window.PROJECT_UPDATES = "
        + json.dumps(updates, ensure_ascii=False, indent=2, sort_keys=True)
        + ";\n"
    )
    UPDATES_FILE.write_text(body, encoding="utf-8")


def all_repositories() -> list[str]:
    app_repos = re.findall(r'\brepo:\s*"([^"]+/[^"]+)"', APP_FILE.read_text(encoding="utf-8"))
    auto_repos = [item.get("repo", "") for item in load_auto_projects()]
    repositories = []
    seen = set()
    for repo in [*app_repos, *auto_repos]:
        normalized = repo.lower()
        if repo and normalized not in seen:
            repositories.append(repo)
            seen.add(normalized)
    return repositories


def optional_github(path: str, token: str, missing_statuses=(404,)):
    try:
        return github_json(path, token)
    except urllib.error.HTTPError as error:
        if error.code in missing_statuses:
            return None
        raise


def repository_snapshot(repo: str, token: str) -> tuple[dict, dict]:
    metadata = github_json(f"/repos/{repo}", token)
    branch = metadata.get("default_branch") or "main"
    commit = github_json(f"/repos/{repo}/commits/{branch}", token)
    readme = optional_github(f"/repos/{repo}/readme", token) or {}
    release = optional_github(f"/repos/{repo}/releases/latest", token) or {}
    state = {
        "defaultBranch": branch,
        "defaultBranchSha": commit.get("sha"),
        "readmeSha": readme.get("sha"),
        "latestReleaseTag": release.get("tag_name"),
        "latestReleasePublishedAt": release.get("published_at"),
        "pushedAt": metadata.get("pushed_at"),
        "checkedAt": datetime.now(JST).isoformat(timespec="seconds"),
    }
    return metadata, state


def compare_change(repo: str, previous: dict, current: dict, token: str) -> tuple[bool, str, dict]:
    old_sha = previous.get("defaultBranchSha")
    new_sha = current.get("defaultBranchSha")
    release_changed = bool(
        previous
        and current.get("latestReleaseTag")
        and current.get("latestReleaseTag") != previous.get("latestReleaseTag")
    )
    if release_changed:
        return True, f"发布了新版本 {current['latestReleaseTag']}。", {}
    if not previous or not old_sha or not new_sha or old_sha == new_sha:
        return False, "默认分支没有需要同步的重要变化。", {}

    compare = optional_github(
        f"/repos/{repo}/compare/{old_sha}...{new_sha}",
        token,
        missing_statuses=(404, 409, 422),
    ) or {}
    ahead = int(compare.get("ahead_by", 0))
    files = [str(item.get("filename", "")) for item in compare.get("files", [])]
    lower_files = [name.lower() for name in files]
    manifest_changed = any(Path(name).name.lower() in MANIFEST_NAMES for name in lower_files)
    docs_changed = any(
        name.startswith("docs/")
        or "install" in name
        or Path(name).name.startswith("readme")
        for name in lower_files
    )

    if manifest_changed:
        return True, "安装依赖或运行配置发生了变化。", compare
    if docs_changed and ahead >= 3:
        return True, f"安装或使用文档发生变化，并包含 {ahead} 个新提交。", compare
    if ahead >= 25:
        return True, f"默认分支累计了 {ahead} 个新提交。", compare
    return False, f"检测到 {ahead} 个新提交，但未达到重要内容更新门槛。", compare


def content_override(generated: dict) -> dict:
    return {key: value for key, value in generated.items() if key in CONTENT_FIELDS}


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="只显示检查结果，不写文件、不生成内容。")
    args = parser.parse_args()

    github_token = os.environ.get("GITHUB_TOKEN", "")
    provider, ai_key, model = resolve_ai_provider()
    if not github_token:
        print("提示：未提供 GITHUB_TOKEN，将使用 GitHub 公共低频额度。")

    state = load_state()
    updates = load_updates()
    repositories = all_repositories()
    important_count = 0

    for repo in repositories:
        key = repo.lower()
        previous = state.get(key, {})
        try:
            metadata, current = repository_snapshot(repo, github_token)
        except urllib.error.HTTPError as error:
            if error.code == 404:
                updates.setdefault(key, {})["maintenanceNote"] = "原仓库已经不存在或不再公开，本站保留历史资料供查询。"
                print(f"保留历史内容：{repo} 当前无法公开访问。")
                continue
            raise

        base_update = updates.setdefault(key, {})
        base_update.update({
            "stars": int(metadata.get("stargazers_count", 0)),
            "language": metadata.get("language") or "未标注",
            "lastCheckedAt": current["checkedAt"],
            "maintenanceNote": (
                "原仓库已归档，本站保留历史资料供查询。"
                if metadata.get("archived") or metadata.get("disabled")
                else ""
            ),
        })
        significant, reason, _compare = compare_change(repo, previous, current, github_token)
        print(f"{repo}: {reason}")

        if significant and not metadata.get("archived") and not metadata.get("disabled"):
            important_count += 1
            if not args.dry_run:
                if not ai_key:
                    expected_key = "DEEPSEEK_API_KEY" if provider == "deepseek" else "OPENAI_API_KEY"
                    raise RuntimeError(f"{repo} 有重要更新，但缺少 {expected_key}。")
                readme = get_readme(repo, github_token)
                print(f"使用 {provider} / {model} 同步 {repo}。")
                generated = generate_project(metadata, readme, ai_key, provider)
                base_update.update(content_override(generated))
                base_update["lastImportantUpdate"] = current["checkedAt"]
                base_update["updateReason"] = reason
        if not args.dry_run:
            state[key] = current

    if args.dry_run:
        print(f"检查完成：{len(repositories)} 个仓库，{important_count} 个达到重要更新门槛。")
        return 0

    save_files(state, updates)
    print(f"每月检查完成：{len(repositories)} 个仓库，更新了 {important_count} 个项目正文。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
