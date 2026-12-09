#!/bin/bash
cd /code/hoksh
rm -f _v2.py _lay.html _dbg2.py _dbg3.py _dbg4.py _dbg5.py _g.sh _g2.sh _g3.sh _shot.sh _w.html _nav.html _nav2.html _nav3.html _nav4.html _nav5.html _nav6.html _clean.py
git checkout -- hadith-module.js
echo "--- status ---"
git status --short
echo "--- commit ---"
git add -A
git -c user.name="Noor Agent" -c user.email="agent@instinct.local" commit -q -m "restore assets/v2 (v2.css 31753 + learn-cards) so the hero has its stylesheet; bump v2 to v5/v4; reader tafsir null guard; sw v856"
git log --oneline -1
git fetch -q origin main
GIT_ASKPASS=/tmp/askpass.sh git push origin HEAD:main 2>&1 | tail -2
