const fs = require('fs');
const path = require('path');
const { processMdFile } = require('./md_to_html');

/**
 * Antigravity PostToolUse Hook Handler
 * Listens to write_to_file / replace_file_content calls, and whenever a .md file is saved,
 * automatically generates a beautifully formatted HTML file in the /ai folder.
 */
function runHook() {
  let inputData = '';

  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    inputData += chunk;
  });

  process.stdin.on('end', () => {
    try {
      if (!inputData.trim()) {
        process.stdout.write('{}');
        return;
      }

      const payload = JSON.parse(inputData);
      const toolArgs = payload.toolCall?.args || {};
      const targetFile = toolArgs.TargetFile || toolArgs.targetFile;
      const workspacePaths = payload.workspacePaths || [];
      const workspaceRoot = workspacePaths[0] || process.cwd();
      const aiDir = path.join(workspaceRoot, 'ai');

      if (targetFile && typeof targetFile === 'string' && targetFile.toLowerCase().endsWith('.md')) {
        if (fs.existsSync(targetFile)) {
          processMdFile(targetFile, aiDir);
        }
      }
    } catch (err) {
      // Silent error output on stdout so agent loop is uninterrupted
      console.error('Hook error:', err.message);
    }

    // Always output valid PostToolUse JSON response
    process.stdout.write('{}');
  });
}

runHook();
