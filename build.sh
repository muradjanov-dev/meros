#!/bin/sh
# index.html ni src/ dagi qismlardan yigʻadi
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>{'; grep -v "module.exports" src/engine.js; cat src/app.js; echo '}</script>'; echo '</body></html>'; } > index.html
