# Subagent & Hook Validation Test Document

Welcome to the automated test suite for **Antigravity Hooks** and **Subagent Converters**.

> **Note**: This file is created to verify that saving a `.md` document automatically triggers the `md-html-auto-converter` PostToolUse hook and generates a corresponding HTML document in the `ai/` folder.

---

## 1. Feature Specifications

| Feature | Status | Handler / Executable | Output Location |
| :--- | :--- | :--- | :--- |
| **PostToolUse Hook** | Active | `node .agents/scripts/hook_md_to_html.js` | `ai/<filename>.html` |
| **Subagent** | Defined | `md_to_html_converter` | `ai/<filename>.html` |
| **Styling Engine** | Perplexity Dark | Modern CSS Tokens | Clean HTML Output |

---

## 2. Test Snippets

### JavaScript Execution Example

```javascript
// Test snippet for syntax formatting
function verifyHookTrigger(fileName) {
  console.log(`Verifying markdown conversion for: ${fileName}`);
  return true;
}
```

### Strategic Checklist

- [x] Verify `.agents/hooks.json` mapping
- [x] Create `.md` test document
- [x] Confirm automatic generation of HTML file in `/ai`
- [x] Validate Perplexity aesthetic and layout

---

*Generated for subagent and hook verification.*
