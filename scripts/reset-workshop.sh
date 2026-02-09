#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

log() { echo "[reset-workshop] $*"; }

# The original tip of `main` is stored in the hidden ref `refs/workshop/main-initial`.
# It lives outside the tree (so amending/committing never makes it stale) and is
# invisible to `git branch` / `git tag`. If the ref is missing, recreate it:
#   git update-ref refs/workshop/main-initial <sha-del-estado-inicial>
SHA_MAIN="$(git rev-parse refs/workshop/main-initial 2>/dev/null)" || {
  log "Falta la ref refs/workshop/main-initial. Recréala con:"
  log "  git update-ref refs/workshop/main-initial <sha-del-estado-inicial>"
  exit 1
}

# Ensure main exists (fallback to master if the repo was renamed)
if ! git show-ref --verify --quiet refs/heads/main; then
  if git show-ref --verify --quiet refs/heads/master; then
    git branch -m master main
  else
    log "No se encontró la rama main/master. Crea main con: git checkout -b main"
    exit 1
  fi
fi

# Abort any in-progress merge/rebase/cherry-pick/revert so we always start clean
git merge --abort 2>/dev/null || true
git rebase --abort 2>/dev/null || true
git cherry-pick --abort 2>/dev/null || true
git revert --abort 2>/dev/null || true
git stash drop 2>/dev/null || true

# Remove untracked files that would block the checkout (keeps ignored files
# such as node_modules/ and dist/), discard local changes and move to main
git clean -fd 2>/dev/null || true
git switch -f main 2>/dev/null || git checkout -q main 2>/dev/null || true

# Restore main's tip first (hard reset while on main), which also restores the
# working tree to the initial state
git reset --hard --quiet "$SHA_MAIN"
log "rama restaurada: main -> $SHA_MAIN"

declare -A BRANCHES
BRANCHES[xDemoxz/Feature/HU-FE-012/Dashboard]=9186641b54266c40b1857fd76c4927b3730d7b5f
BRANCHES[Ronaldo/Feature/HU-FE-013/Orders]=1eb91b83c44c9d4d94089e8eabb40cf04bb4f1b5
BRANCHES[isaicatano1-bit/Bugfix/HU-FE-011/Navbar]=b7a7e5b7380521fe6da83fc9ba23d346d773b71f
BRANCHES[Its-JrDev/Hotfix/HU-FE-006/Login]=131c4c2c822d0ea85e630e8100b786cb6df56687
BRANCHES[Its-JrDev/Feature/HU-FE-015/Export]=6366bd89f5b2dd4dadd7e4c47651c17e8ddbe698
BRANCHES[release/v1.0]=10f2ab7572d8c3bc8cfc055abacd1947a8b302ad

# Restore each workshop branch to its original commit
for b in "${!BRANCHES[@]}"; do
  if git show-ref --verify --quiet "refs/heads/$b"; then
    git branch -f "$b" "${BRANCHES[$b]}"
  else
    git branch "$b" "${BRANCHES[$b]}"
  fi
  log "rama restaurada: $b -> ${BRANCHES[$b]}"
done

# Delete any branch that is not part of the workshop
for b in $(git for-each-ref --format='%(refname:short)' refs/heads/); do
  if [ -z "${BRANCHES[$b]+x}" ] && [ "$b" != "main" ]; then
    git branch -D "$b" >/dev/null
    log "rama extra eliminada: $b"
  fi
done

# Delete any tag that is not part of the workshop, then restore v1.0.0
for t in $(git for-each-ref --format='%(refname:short)' refs/tags/); do
  if [ "$t" != "v1.0.0" ]; then
    git tag -d "$t" >/dev/null
    log "tag extra eliminado: $t"
  fi
done

git tag -a -f v1.0.0 -m "Release 1.0.0" 10f2ab7572d8c3bc8cfc055abacd1947a8b302ad >/dev/null
log "tag restaurado: v1.0.0"

# Hard reset main to its initial commit and re-pin the hidden ref
git reset --hard --quiet "$SHA_MAIN"
git update-ref refs/workshop/main-initial "$SHA_MAIN"
log "main restaurado en su estado inicial"

echo ""
log "Estado final:"
git log --oneline -5
echo ""
git branch
echo ""
git tag -n1
