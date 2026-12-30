#!/bin/bash
# UX Validation Agent Script
# Invoked when UI/UX changes are made to validate consistency
# Canonical location: .opencode/agents/ux-validation.sh
# Can also be run from project root: ./ux-validation.sh

set -e

# Default values
PROJECT_SUMMARY=""
CHANGES_JSON=""
PROJECT_DIR=""

# Resolve project directory: prefer current dir, then parent, then lookup .opencode
if [[ -z "$PROJECT_ROOT" && -n "$1" ]]; then
  # Check if first arg is --summary or --changes
  if [[ "$1" == "--summary" ]]; then
    PROJECT_DIR="$(pwd)"
  elif [[ "$1" == "--changes" ]]; then
    PROJECT_DIR="$(pwd)"
  else
    PROJECT_DIR="$(pwd)"
  fi
elif [[ -z "$PROJECT_ROOT" ]]; then
  PROJECT_DIR="$(pwd)"
fi

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --summary)
      PROJECT_SUMMARY="$2"
      shift 2
      ;;
    --changes)
      CHANGES_JSON="$2"
      shift 2
      ;;
    --project)
      PROJECT_DIR="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1"
      exit 1
      ;;
  esac
done

# Validate required arguments
if [[ -z "$PROJECT_SUMMARY" ]]; then
  echo "ERROR: Project summary is required (--summary)"
  exit 1
fi

if [[ -z "$CHANGES_JSON" ]]; then
  echo "ERROR: Changes details are required (--changes)"
  exit 1
fi

# Determine project root if not specified
if [[ -z "$PROJECT_DIR" || "$PROJECT_DIR" == "." ]]; then
  PROJECT_DIR="$(pwd)"
fi

# Check if we're in a project with UX validation config
if [[ ! -f "$PROJECT_DIR/UX-VALIDATION-AGENT.md" && ! -f "$PROJECT_DIR/.opencode/agents/UX-VALIDATION-AGENT.md" ]]; then
  echo "WARNING: No UX validation config found in $PROJECT_DIR"
  echo "Looking in parent directories..."
  # Search upward for .opencode
  SEARCH_DIR="$PROJECT_DIR"
  for i in {1..5}; do
    SEARCH_DIR="$(dirname "$SEARCH_DIR")"
    if [[ -f "$SEARCH_DIR/.opencode/agents/UX-VALIDATION-AGENT.md" ]]; then
      PROJECT_DIR="$SEARCH_DIR"
      break
    fi
    if [[ "$SEARCH_DIR" == "/" ]]; then
      break
    fi
  done
fi

echo "=== UX Validation Agent ==="
echo "Project: audit-web"
echo ""

# 1. Validate color palette
echo "🔍 Checking color palette consistency..."

# Extract new colors from changes if mentioned
NEW_COLORS=$(python3 -c "
import json, sys
try:
    # Try to load from changes JSON string
    data = json.loads('$CHANGES_JSON')
    colors = data.get('newColors', [])
    for c in colors:
        print(c)
except:
    print('none')
" 2>/dev/null || echo "none")

if [[ "$NEW_COLORS" != "none" ]]; then
  echo "New colors introduced: $NEW_COLORS"
  # Check against existing palette
  for color in $NEW_COLORS; do
    # Primary palette check
    if [[ "$color" != "#070085" && "$color" != "#6767C4" && "$color" != "#00D4FF" && "$color" != "#4caf50" && "$color" != "#f44336" && "$color" != "#ff9800" && "$color" != "#2196f3" && "$color" != "#7f7f7f" ]]; then
      echo "⚠️ WARNING: Color $color not in existing palette"
      echo "   Existing primary: #070085, #6767C4, #00D4FF"
      echo "   Existing secondary: #4caf50, #f44336, #ff9800, #2196f3"
      echo "   Existing text: #7f7f7f"
    else
      echo "✅ Color $color is in existing palette"
    fi
  done
fi

# 2. Validate font usage
echo ""
echo "🔍 Checking font family consistency..."

NEW_FONTS=$(python3 -c "
import json, sys
try:
    data = json.loads('$CHANGES_FILE')
    fonts = data.get('newFonts', [])
    for f in fonts:
        print(f)
except:
    print('none')
" 2>/dev/null || echo "none")

if [[ "$NEW_FONTS" != "none" ]]; then
  echo "New fonts introduced: $NEW_FONTS"
  for font in $NEW_FONTS; do
    if [[ "$font" != "Gilroy" && "$font" != "Gillroy" ]]; then
      echo "⚠️ WARNING: Font '$font' is not Gilroy"
      echo "   Project uses: Gilroy Regular, Gilroy Bold, Gilroy ExtraBold"
    else
      echo "✅ Font '$font' is Gilroy (consistent)"
    fi
  done
else
  echo "No new fonts specified - assuming Gilroy is used"
  echo "✅ Font usage assumed consistent with Gilroy"
fi

# 3. Validate spacing utilities
echo ""
echo "🔍 Checking spacing/margin utility consistency..."

NEW_SPACING=$(python3 -c "
import json, sys
try:
    data = json.loads('$CHANGES_JSON')
    spacing = data.get('newSpacing', [])
    for s in spacing:
        print(s)
except:
    print('none')
" 2>/dev/null || echo "none")

if [[ "$NEW_SPACING" != "none" ]]; then
  echo "New spacing values: $NEW_SPACING"
  for spacing in $NEW_SPACING; do
    # Check if uses existing utilities (m-t-20, m-r-10, m-l-10)
    case "$spacing" in
      *m-t-20*|*m-r-10*|*m-l-10*)
        echo "✅ Spacing uses existing utility class"
        ;;
      *)
        echo "⚠️ WARNING: Spacing '$spacing' not using existing utilities"
        echo "   Existing: .m-t-20, .m-r-10, .m-l-10"
        ;;
      esac
  done
else
  echo "No new spacing specified - assuming existing utilities used"
  echo "✅ Spacing assumed consistent with existing utilities"
fi

# 4. Validate component patterns
echo ""
echo "🔍 Checking component pattern consistency..."

# Check for button-proximity usage
if grep -q "button-proximity" "$PROJECT_DIR/src/app/**/*.scss" 2>/dev/null || grep -q "\.button-proximity" "$PROJECT_DIR/src/app/"**/*.scss 2>/dev/null; then
  echo "✅ button-proximity class referenced"
else
  echo "💡 Note: button-proximity class is used for button spacing in the project"
fi

# Check for audit-card pattern
if grep -q "audit-card" "$PROJECT_DIR"/src/app/**/*.scss 2>/dev/null; then
  echo "✅ audit-card pattern referenced"
fi

# 5. Summary
echo ""
echo "=== Validation Complete ==="
echo "Project summary: $PROJECT_SUMMARY"
echo ""

echo "UX validation report generated above."
echo "For full validation, refer to .opencode/agents/UX-VALIDATION-AGENT.md for the complete checklist."