#!/usr/bin/env bash
# Build and publish yonocompany.com on the aaPanel server, then notify IndexNow.
# Install once:  cp /opt/yonocompany/deploy/aapanel-deploy.sh /root/deploy-yonocompany.sh && chmod +x /root/deploy-yonocompany.sh
set -euo pipefail
SRC=/opt/yonocompany
SITE=/www/wwwroot/yonocompany.com
[ -d "$SRC/.git" ] || git clone https://github.com/DarkMagician79/Yono-Company.git "$SRC"
cd "$SRC"
git fetch --quiet origin main
git reset --hard origin/main
npm ci --no-audit --no-fund
npm run build
rsync -a --delete --exclude='.user.ini' --exclude='.well-known' --exclude='.htaccess' dist/ "$SITE"/
find "$SITE" -path "$SITE/.user.ini" -prune -o -exec chown www:www {} +
echo "Deployed $(git rev-parse --short HEAD) to $SITE"
# Tell Bing and other IndexNow engines about new or changed pages (the site stays deployed if this fails).
node scripts/indexnow.mjs || echo "IndexNow submission failed; the site is deployed. Rerun: cd $SRC && node scripts/indexnow.mjs"
