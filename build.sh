#!/usr/bin/env bash
# Builds the server and frontend images: ./build.sh [tag]
# Further arguments go to docker build: ./build.sh latest --no-cache
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
tag="${1:-latest}"
if (($#)); then shift; fi

for app in server frontend; do
	echo "==> Building printjob-$app:$tag"
	docker build "$@" -f "$root/$app/Dockerfile" -t "printjob-$app:$tag" "$root"
done
