#!/usr/bin/env bash
# Facilitator, once, about 10 minutes before the dojo (or the day before).
# Creates the GitHub repo, the labels, the wayfinder map, the 9 feature issues,
# invites the consultants and protects main.
#
#   scripts/dojo-setup.sh <owner>/hub [github-user ...]
#
# Needs: gh auth login. Run it from the repo root, on the skeleton commit.
set -euo pipefail

REPO="${1:?usage: scripts/dojo-setup.sh <owner>/<name> [github-user ...]}"
shift
cd "$(git rev-parse --show-toplevel)"

echo "→ repo $REPO"
if ! gh repo view "$REPO" >/dev/null 2>&1; then
  gh repo create "$REPO" --public --source . --remote origin --push
else
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$REPO.git"
  git push -u origin main
fi
git tag -f skeleton && git push -f origin skeleton

echo "→ labels"
label() { gh label create "$1" --repo "$REPO" --color "$2" --description "$3" --force >/dev/null; }
label "wayfinder:map" 5319e7 "The map of the effort"
label "dojo:feature" 5652ff "One consultant's feature"
label "needs-triage" ededed "Maintainer needs to evaluate"
label "needs-info" d4c5f9 "Waiting on reporter"
label "ready-for-agent" 0e8a16 "Fully specified, ready for an agent"
label "ready-for-human" 1d76db "Needs a human"
label "wontfix" ffffff "Will not be actioned"

echo "→ map"
MAP_URL=$(gh issue create --repo "$REPO" --title "Hub V1 — dojo map" --label "wayfinder:map" --body-file docs/dojo/map.md)
MAP=${MAP_URL##*/}

echo "→ feature issues"
for f in docs/dojo/issues/*.md; do
  title=$(head -1 "$f" | sed 's/^# //')
  body=$(printf 'Part of #%s\n\n%s\n' "$MAP" "$(tail -n +3 "$f")")
  url=$(gh issue create --repo "$REPO" --title "$title" --label "dojo:feature,needs-triage" --body "$body")
  n=${url##*/}
  id=$(gh api "repos/$REPO/issues/$n" --jq .id)
  gh api -X POST "repos/$REPO/issues/$MAP/sub_issues" -F sub_issue_id="$id" >/dev/null 2>&1 \
    || echo "  (sub-issues not available: #$n links to the map in its body)"
  echo "  #$n $title"
done

for u in "$@"; do
  echo "→ invite $u"
  gh api -X PUT "repos/$REPO/collaborators/$u" -f permission=push >/dev/null
done

echo "→ protect main (pull request only, no CI)"
gh api -X PUT "repos/$REPO/branches/main/protection" --input - >/dev/null <<JSON || echo "  (protection refused: set it later, or keep the rule verbal)"
{"required_status_checks":null,
 "enforce_admins":false,
 "required_pull_request_reviews":{"required_approving_review_count":0},
 "restrictions":null}
JSON

echo "Done. Map: $MAP_URL"
echo "Assign one feature per person:  gh issue edit <n> --repo $REPO --add-assignee <github-user>"
