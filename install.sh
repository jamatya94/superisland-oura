#!/bin/bash

set -euo pipefail

EXTENSION_ID="superisland-oura"

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
SOURCE_DIR="$PROJECT_DIR/extension"
SUPERISLAND_EXTENSIONS_DIR="$HOME/Library/Application Support/SuperIsland/Extensions"
DESTINATION_DIR="$SUPERISLAND_EXTENSIONS_DIR/$EXTENSION_ID"

echo "Installing SuperIsland Oura..."

# Make sure the source extension exists.
if [[ ! -d "$SOURCE_DIR" ]]; then
    echo "Error: extension directory not found:"
    echo "$SOURCE_DIR"
    exit 1
fi

# Make sure the required extension files exist.
if [[ ! -f "$SOURCE_DIR/manifest.json" || ! -f "$SOURCE_DIR/index.js" ]]; then
    echo "Error: extension must contain manifest.json and index.js."
    exit 1
fi

# Validate manifest.json before touching the installed extension.
if ! /usr/bin/python3 -m json.tool "$SOURCE_DIR/manifest.json" >/dev/null 2>&1; then
    echo "Error: manifest.json is not valid JSON."
    exit 1
fi

# Ensure SuperIsland's user extension directory exists.
mkdir -p "$SUPERISLAND_EXTENSIONS_DIR"

# Replace the previous development installation.
rm -rf "$DESTINATION_DIR"
cp -R "$SOURCE_DIR" "$DESTINATION_DIR"

echo "Installed successfully:"
echo "$DESTINATION_DIR"
echo
echo "Reload Oura from SuperIsland → Settings → Extensions."