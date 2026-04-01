#!/bin/bash
set -e

REPO_URL="https://Vikram-0-7:${GITHUB_PERSONAL_ACCESS_TOKEN}@github.com/Vikram-0-7/world.git"

echo "Setting up GitHub remote..."
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"

echo "Pushing to GitHub..."
git push -u origin main --force

echo "Done! Code pushed to https://github.com/Vikram-0-7/world"
