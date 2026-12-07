"""v697: build one CSS file and one JS file for the homepage so the phone makes ~26 requests instead of ~59.
Sources and order are exactly what index.html linked before; nothing is reordered or edited."""
import re, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = open('index.html', encoding='utf8').read()

CSS = ["noor-bundle-v418.css","noor-search-v418.css","noor-perf-v560.css","noor-polish-v561.css",
       "noor-upgrade-v418.css","noor-home-v418.css","noor-welcome-mobile-v424.css","noor-install-v430.css",
       "noor-inner-v470.css","noor-audit-v486.css","noor-install-v530.css","noor-photos-mobile-v638.css",
       "noor-fonts-local-v645.css","noor-mobile-tools-v421.css","noor-darkfix-v651.css",
       "noor-feature-icons-v654.css","noor-fix-v655.css"]

JS = ["noor-upgrade-v418.js","noor-home-v418.js","noor-mobile-tools-v421.js","noor-install-v430.js",
      "noor-inner-v470.js","noor-audit-v486.js","noor-legibility-v1.js","noor-apk-v634.js",
      "noor-nav-top-v651.js","noor-sw-register-v654.js","noor-hero-caption-v651.js",
      "noor-feature-icons-v654.js","noor-normalize-v658.js","noor-offline-warm-v659.js",
      "noor-perf-lazy-v637.js","noor-gateway-v642.js","noor-supabase-lazy-v642.js","noor-ios-tip-bar-v619.js"]

out = []
for f in CSS:
    if not os.path.exists(f):
        raise SystemExit('missing css ' + f)
    out.append('/* %s */\n' % f + open(f, encoding='utf8').read().strip())
open('noor-home-css-v697.css', 'w', encoding='utf8').write('\n'.join(out) + '\n')

parts = []
for f in JS:
    if not os.path.exists(f):
        raise SystemExit('missing js ' + f)
    parts.append('/* %s */\ntry{\n' % f + open(f, encoding='utf8').read().strip() + '\n}catch(e){try{console.warn("[noor] %s",e)}catch(_){}}\n' % f)
open('noor-home-js-v697.js', 'w', encoding='utf8').write('\n'.join(parts) + '\n')
print('css', os.path.getsize('noor-home-css-v697.css'), 'js', os.path.getsize('noor-home-js-v697.js'))
