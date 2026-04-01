#!/bin/bash
set -e

REPO_URL="https://Vikram-0-7:${GITHUB_PERSONAL_ACCESS_TOKEN_1}@github.com/Vikram-0-7/world.git"

git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main --force

echo "Done! Pushed to https://github.com/Vikram-0-7/world"
