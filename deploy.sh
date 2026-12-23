#!/usr/bin/env bash
set -euo pipefail

KEY=~/.ssh/vps_lab
pnpm build
ssh -i "$KEY" -p 2222 deploy@localhost 'rm -rf /home/deploy/app'
scp -q -i "$KEY" -P 2222 -r .output deploy@localhost:/home/deploy/app
ssh -i "$KEY" -p 2222 deploy@localhost 'sudo systemctl restart nuxt'
curl -q -fsSI http://localhost:8080 | head -n 1