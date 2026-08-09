const fs = require('fs');
const path = require('path');

/**
 * Pure Node.js Markdown to HTML Converter
 * Converts Markdown files into sleek, responsive Perplexity-style HTML pages.
 */
function convertMarkdownToHtml(markdownText, title = 'Document') {
  let lines = markdownText.split(/\r?\n/);
  let htmlOutput = [];
  let inCodeBlock = false;
  let codeBlockLang = '';
  let codeBlockContent = [];
  let inList = false;
  let listType = null;
  let inTable = false;
  let tableRows = [];

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function parseInline(text) {
    if (!text) return '';
    let result = escapeHtml(text);

    result = result.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
    result = result.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    result = result.replace(/\*(.*?)\*/g, '<em>$1</em>');
    result = result.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="link">$1</a>');

    return result;
  }

  function closeList() {
    if (inList) {
      htmlOutput.push(`</${listType}>`);
      inList = false;
      listType = null;
    }
  }

  function closeTable() {
    if (inTable && tableRows.length > 0) {
      let tableHtml = '<div class="table-container"><table>';
      tableRows.forEach((row, idx) => {
        const cells = row.split('|').map(c => c.trim()).filter((c, i, a) => i > 0 && i < a.length - 1);
        if (idx === 0) {
          tableHtml += '<thead><tr>';
          cells.forEach(c => tableHtml += `<th>${parseInline(c)}</th>`);
          tableHtml += '</tr></thead><tbody>';
        } else if (idx === 1 && cells.every(c => /^:?-+:?$/.test(c))) {
          // Separator row, skip
        } else {
          tableHtml += '<tr>';
          cells.forEach(c => tableHtml += `<td>${parseInline(c)}</td>`);
          tableHtml += '</tr>';
        }
      });
      tableHtml += '</tbody></table></div>';
      htmlOutput.push(tableHtml);
      inTable = false;
      tableRows = [];
    }
  }

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        htmlOutput.push(`<pre><code class="language-${codeBlockLang}">${escapeHtml(codeBlockContent.join('\n'))}</code></pre>`);
        inCodeBlock = false;
        codeBlockContent = [];
        codeBlockLang = '';
      } else {
        closeList();
        closeTable();
        inCodeBlock = true;
        codeBlockLang = line.trim().replace(/^```/, '').trim() || 'text';
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      closeList();
      inTable = true;
      tableRows.push(line.trim());
      continue;
    } else if (inTable) {
      closeTable();
    }

    if (/^---+$|^==+$|^\*\*\*+$/.test(line.trim())) {
      closeList();
      htmlOutput.push('<hr class="divider"/>');
      continue;
    }

    if (/^#{1,6}\s/.test(line.trim())) {
      closeList();
      const level = line.trim().match(/^(#{1,6})\s/)[1].length;
      const text = line.trim().replace(/^#{1,6}\s/, '');
      htmlOutput.push(`<h${level} class="heading-h${level}">${parseInline(text)}</h${level}>`);
      continue;
    }

    if (line.trim().startsWith('>')) {
      closeList();
      const quoteText = line.trim().replace(/^>\s?/, '');
      htmlOutput.push(`<blockquote class="blockquote">${parseInline(quoteText)}</blockquote>`);
      continue;
    }

    if (/^[\*\-\+]\s/.test(line.trim())) {
      if (!inList || listType !== 'ul') {
        closeList();
        inList = true;
        listType = 'ul';
        htmlOutput.push('<ul class="list">');
      }
      const itemText = line.trim().replace(/^[\*\-\+]\s/, '');
      htmlOutput.push(`<li>${parseInline(itemText)}</li>`);
      continue;
    }

    if (/^\d+\.\s/.test(line.trim())) {
      if (!inList || listType !== 'ol') {
        closeList();
        inList = true;
        listType = 'ol';
        htmlOutput.push('<ol class="list">');
      }
      const itemText = line.trim().replace(/^\d+\.\s/, '');
      htmlOutput.push(`<li>${parseInline(itemText)}</li>`);
      continue;
    }

    closeList();

    if (line.trim() === '') {
      continue;
    }

    htmlOutput.push(`<p class="paragraph">${parseInline(line)}</p>`);
  }

  closeList();
  closeTable();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #090D16;
      --card-bg: #111827;
      --text-main: #F3F4F6;
      --text-muted: #9CA3AF;
      --accent: #F59E0B;
      --border: rgba(255, 255, 255, 0.1);
      --code-bg: #1E293B;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background-color: var(--bg);
      color: var(--text-main);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      line-height: 1.7;
      min-height: 100vh;
      display: flex;
      justify-content: center;
    }
    .container {
      width: 100%;
      max-width: 900px;
      margin: 40px 20px;
      padding: 48px;
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 32px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    }
    h1, h2, h3, h4, h5, h6 { font-weight: 900; color: #FFFFFF; margin-top: 1.8em; margin-bottom: 0.6em; letter-spacing: -0.02em; }
    .heading-h1 { font-size: 2.5rem; color: var(--accent); border-bottom: 2px solid var(--border); padding-bottom: 12px; margin-top: 0; }
    .heading-h2 { font-size: 1.8rem; }
    .heading-h3 { font-size: 1.35rem; }
    .heading-h4 { font-size: 1.1rem; }
    p.paragraph { margin-bottom: 1.2rem; color: var(--text-main); font-size: 1rem; }
    .link { color: var(--accent); text-decoration: none; font-weight: 600; border-bottom: 1px dashed var(--accent); }
    .link:hover { color: #FBBF24; border-bottom-style: solid; }
    .inline-code { background: var(--code-bg); color: #FDE68A; padding: 3px 8px; border-radius: 8px; font-family: 'JetBrains Mono', monospace; font-size: 0.9em; }
    pre { background: #0F172A; padding: 20px; border-radius: 16px; border: 1px solid var(--border); overflow-x: auto; font-family: 'JetBrains Mono', monospace; font-size: 0.9em; color: #E2E8F0; }
    blockquote.blockquote { margin: 24px 0; padding: 16px 24px; background: rgba(245, 158, 11, 0.08); border-left: 4px solid var(--accent); border-radius: 12px; color: #FDE68A; }
    ul.list, ol.list { margin-bottom: 1.5rem; padding-left: 28px; }
    li { margin-bottom: 0.5rem; }
    .divider { border: 0; height: 1px; background: var(--border); margin: 40px 0; }
    .table-container { overflow-x: auto; margin: 24px 0; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th, td { padding: 14px 18px; border-bottom: 1px solid var(--border); }
    th { background: rgba(255, 255, 255, 0.05); color: var(--accent); font-weight: 700; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 0.05em; }
    tr:hover td { background: rgba(255, 255, 255, 0.02); }
    footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--border); font-size: 0.85rem; color: var(--text-muted); }
  </style>
</head>
<body>
  <div class="container">
    ${htmlOutput.join('\n    ')}
    <footer>Auto-generated HTML document from Markdown</footer>
  </div>
</body>
</html>`;
}

function processMdFile(mdFilePath, targetDir) {
  if (!fs.existsSync(mdFilePath)) return null;

  const fileContent = fs.readFileSync(mdFilePath, 'utf8');
  const fileName = path.basename(mdFilePath, '.md');
  const title = fileName.replace(/_/g, ' ').replace(/-/g, ' ');
  const htmlContent = convertMarkdownToHtml(fileContent, title);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const outputFilePath = path.join(targetDir, `${fileName}.html`);
  fs.writeFileSync(outputFilePath, htmlContent, 'utf8');
  console.log(`Converted: ${mdFilePath} -> ${outputFilePath}`);
  return outputFilePath;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const targetFile = args[0];
  const workspaceRoot = process.cwd();
  const aiDir = path.join(workspaceRoot, 'ai');

  if (targetFile) {
    processMdFile(path.resolve(targetFile), aiDir);
  } else {
    fs.readdirSync(workspaceRoot).forEach((file) => {
      if (file.endsWith('.md')) {
        processMdFile(path.join(workspaceRoot, file), aiDir);
      }
    });
  }
}

module.exports = { convertMarkdownToHtml, processMdFile };
