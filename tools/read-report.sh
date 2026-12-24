#!/bin/sh
# Reads a report saved by the game (Settings > Record runs, then R after a death): prints the deaths and the
# moments before the last one, then plays the recorded microphone through this copy's pitch detector.
# Usage: tools/read-report.sh report.json [seconds to show, default 3]
here=$(cd "$(dirname "$0")" && pwd)
exec /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc "$here/read-report.js" -- "$here/../index.html" "$1" "${2:-3}"
