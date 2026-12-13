#!/bin/sh
# يثبّت بوابة تدقيق الاقتباسات كـ pre-push hook في المستودع المحلي
set -e
cd "$(git rev-parse --show-toplevel)"
cat > .git/hooks/pre-push <<'HOOK'
#!/bin/sh
# بوابة تدقيق الاقتباسات: تمنع push لأي صفحة موضوع فيها آية/حديث غير مطابق لسياقه
cd "$(git rev-parse --show-toplevel)" || exit 1
python3 tools_build/audit_quotes.py --gate || exit 1
exit 0
HOOK
chmod +x .git/hooks/pre-push
echo "تم تثبيت pre-push: python3 tools_build/audit_quotes.py --gate"
