#!/bin/zsh
set -e
unsetopt BG_NICE
cd "${0:A:h}"
export NEXT_TELEMETRY_DISABLED=1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
url="http://127.0.0.1:3468/"
ready() {
  curl --noproxy '*' --max-time 3 -fsS "$url" 2>/dev/null | grep -q '/stories/lane.webp'
}
if ready; then
  open "$url"
  exit 0
fi
if [[ -s "$HOME/.nvm/nvm.sh" ]]; then
  source "$HOME/.nvm/nvm.sh" --no-use
  nvm use --silent 22 || nvm use --silent default
fi
if [[ ! -x node_modules/.bin/next ]]; then
  echo "请在项目目录安装依赖 npm ci"
  exit 1
fi
if [[ ! -f .next/BUILD_ID ]] || [[ -n "$(find app lib content public/stories -type f -newer .next/BUILD_ID -print -quit)" ]]; then
  npm run build
fi
echo "预览期间请保留这个窗口。按 Control 和 C 可结束预览。"
(
  for step in {1..30}; do
    if ready; then
      open "$url"
      break
    fi
    sleep 1
  done
) &
exec ./node_modules/.bin/next start -H 127.0.0.1 -p 3468
