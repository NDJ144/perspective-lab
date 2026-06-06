#!/usr/bin/env bash
#
# Generate the 14 real scene images with Higgsfield GPT Image 2 and drop them
# into ../assets with the exact filenames the site already references. Running
# this overwrites any placeholder of the same name, so the site picks up the
# real images automatically -- no HTML changes needed.
#
# Requirements:
#   - higgsfield CLI installed and authenticated (`higgsfield auth login`)
#   - jq, curl, and macOS `sips` (already present on macOS)
#
# Cost note: on the free plan each 2k/high image costs ~7 credits, so all 14
# need ~98 credits. Top up or use a paid plan before a full run. To generate
# just one panel, pass its name, e.g.:  ./generate-images.sh red-sea-god
#
set -euo pipefail

ASSETS="$(cd "$(dirname "$0")/.." && pwd)/assets"
ONLY="${1:-}"
ASPECT="16:9"
RES="2k"
QUALITY="high"

command -v higgsfield >/dev/null || { echo "higgsfield CLI not found. See https://github.com/higgsfield-ai/cli"; exit 1; }
command -v jq >/dev/null || { echo "jq not found"; exit 1; }
mkdir -p "$ASSETS"

gen() {
  local name="$1" prompt="$2"
  if [ -n "$ONLY" ] && [ "$ONLY" != "$name" ]; then return 0; fi
  echo "==> $name"
  local url
  url=$(printf '%s' "$prompt" | higgsfield generate create gpt_image_2 \
        --aspect_ratio "$ASPECT" --resolution "$RES" --quality "$QUALITY" \
        --wait --wait-timeout 10m --json 2>/dev/null | jq -r '.[0].result_url // empty')
  if [ -z "$url" ]; then
    echo "   FAILED (no result url) -- prompt may be content-filtered; soften wording and retry."
    return 1
  fi
  local tmp; tmp="$(mktemp).png"
  curl -fsSL -o "$tmp" "$url"
  sips -s format jpeg -s formatOptions 86 "$tmp" --out "$ASSETS/$name.jpg" >/dev/null
  rm -f "$tmp"
  echo "   saved assets/$name.jpg"
}

# ---- Scene prompts (Human view = obstacle, God's view = opportunity) ----

gen "red-sea-human" "8K ultra-realistic cinematic biblical scene, Israelites trapped at the edge of the Red Sea, massive dark sea waves blocking the path ahead, Egyptian chariots and soldiers charging from behind in the dusty desert, terrified families holding children, people crying and pointing, dramatic storm clouds, golden desert sand, realistic ancient Hebrew clothing, fear and panic, wide-angle cinematic composition, natural lighting, hyper-detailed, realistic skin, realistic fabric, no fantasy elements"

gen "red-sea-god" "8K ultra-realistic cinematic biblical scene, Red Sea split open into towering walls of water, a dry path glowing with divine light through the sea, Israelites walking forward safely, Egyptian army far behind in confusion, heavenly overhead perspective showing the hidden path and complete deliverance, majestic atmosphere, realistic water physics, golden light breaking through clouds, cinematic realism, hyper-detailed, awe-inspiring, no cartoon style"

gen "jericho-human" "8K ultra-realistic biblical scene, Israelites standing outside the enormous walls of Jericho, massive stone fortress walls towering high, locked gates, guards watching from above, Israelites appearing small and outmatched, dusty desert ground, ancient robes, dramatic intimidating scale, realistic stone texture, cinematic wide shot, human perspective of impossibility"

gen "jericho-god" "8K ultra-realistic biblical scene, walls of Jericho collapsing outward in clouds of dust, Israelites marching with trumpets and the Ark of the Covenant, divine golden light shining from above, city opened before them, people witnessing the impossible, dynamic cinematic realism, realistic crumbling stone, powerful movement, heavenly perspective of victory"

gen "david-human" "8K ultra-realistic biblical valley scene, giant warrior Goliath towering in the valley in heavy bronze armor, young shepherd David standing small with a sling, Israelite soldiers uneasy in the background, Philistine ranks watching, dusty valley, dramatic sunlight, intense scale difference, realistic ancient armor and fabric, cinematic realism, tension and awe"

gen "david-god" "8K ultra-realistic biblical valley scene, young David standing with calm faith as golden divine light shines behind him, Goliath in the distance appearing small despite his size, subtle future-king symbolism with soft crown-like light above David, sling in hand, the moment transformed into divine victory, cinematic realism, detailed textures, powerful hopeful atmosphere"

gen "gideon-human" "8K ultra-realistic biblical night scene, Gideon and only 300 men standing on a hillside looking down at a vast enemy camp filling the valley, thousands of tents and torches below, the men holding clay jars, trumpets, and torches, anxious faces, dark blue night sky, realistic ancient clothing, human perspective of being outnumbered, cinematic realism"

gen "gideon-god" "8K ultra-realistic biblical night scene, Gideon's 300 surrounding the enemy camp with torches blazing from broken jars, trumpets raised, the enemy camp thrown into confusion below, divine strategy visible from an elevated heavenly perspective, golden firelight and dramatic shadows, victory through weakness, cinematic realism, highly detailed, epic atmosphere"

gen "jordan-human" "8K ultra-realistic biblical scene, Israelites standing before the flooded Jordan River, powerful muddy water rushing fast, families and priests looking uncertain, the Promised Land visible far across the river but unreachable, cloudy sky, ancient robes, realistic desert vegetation, emotional faces, obstacle-centered composition, cinematic documentary realism, high detail"

gen "jordan-god" "8K ultra-realistic biblical scene, Jordan River miraculously stopped upstream, dry riverbed opened for Israelites to cross, priests carrying the Ark of the Covenant standing firmly in the middle, people crossing toward the Promised Land, warm divine sunlight illuminating the path, elevated heavenly perspective, realistic textures, cinematic realism, powerful hopeful atmosphere"

gen "flood-human" "8K ultra-realistic biblical scene, Noah's ark under construction on dry land before the flood, townspeople mocking and laughing in the foreground, huge wooden ark towering behind Noah, dark clouds forming in the distance, animals beginning to gather, realistic ancient clothing, dramatic tension, human skepticism, cinematic realism, detailed wood texture, natural lighting"

gen "flood-god" "8K ultra-realistic biblical scene, massive wooden ark floating safely above the floodwaters, pairs of animals protected near the openings, Noah's family safe, storm clearing as warm golden light shines on the ark, a rainbow beginning to appear in the distance, heavenly elevated perspective showing preservation and new beginning, cinematic realism, emotional, majestic"

gen "joseph-human" "8K ultra-realistic biblical scene, Joseph sitting alone in an ancient Egyptian prison cell, stone walls, dim light through a small window, simple worn robe, emotional but faithful expression, deep shadows, loneliness, sense of delay and injustice, realistic historical Egyptian setting, cinematic realism, detailed textures, somber atmosphere"

gen "joseph-god" "8K ultra-realistic biblical scene, symbolic perspective of Joseph's prison giving way to Pharaoh's palace, Joseph standing in Egyptian royal clothing, grain storehouses filled in the background, people being saved from famine, warm divine light connecting prison to palace, heavenly perspective showing purpose and preparation, cinematic realism, highly detailed, hopeful atmosphere"

echo "Done. Images written to $ASSETS"
