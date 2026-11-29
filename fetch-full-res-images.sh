#!/usr/bin/env bash
# Downloads the full-resolution generated images (links valid until 6 Dec 2026) and replaces the preview thumbnails.
# Run from this folder:  bash fetch-full-res-images.sh   (needs curl + ImageMagick)
set -e
cd "$(dirname "$0")/assets/img"
dl(){ curl -fL -o "$1.png" "https://www.figma.com/api/mcp/asset/$2.png" && convert "$1.png" -strip -quality 84 "$1.jpg" && rm "$1.png" && echo "✓ $1"; }
dl bouquet 792a0d92-5682-4dbb-b1d0-f16bc440e348
dl burgundy-set 6702be1a-3823-4a0e-93bd-2d0dfa32c6db
dl rose-keychain 7c68e5fa-6843-4080-8cc8-3606c23e597c
dl kit 18c68532-1e51-4781-8d78-84cc296442b9
dl course 9b08763a-b3ed-4fd8-8054-237710d25c42
dl nursery 4baab6dd-d6b8-487d-9a25-024a84028f87
dl bag-bookmarks 20c8e869-390e-43cd-a7f4-ad0e82998184
dl custom-dolls f5eae7a3-0f43-4913-b456-0c7a896ceb3f
dl yarn-wall 4cb16976-762c-4c66-bad7-046827878ff6
dl tote-hat 544f8d84-6499-4772-b4d4-e27565507470
dl bouquet-pastel 605f7c60-df72-4ee9-9559-58cecc11ab2a
