#!/bin/sh
# البوابة إجبارية قبل أي push: الهوك معطّل في البيئة دي (core.hooksPath=/dev/null من سطر الأوامر)
set -e
cd "$(git rev-parse --show-toplevel)"
python3 tools_build/audit_quotes.py --gate
T=$(cat /home/sandbox/.vault/github-token-hoksh-preview-071834/password)
B=$(printf 'x-access-token:%s' "$T" | base64 -w0)
git -c http.extraHeader="Authorization: Basic $B" push origin main
