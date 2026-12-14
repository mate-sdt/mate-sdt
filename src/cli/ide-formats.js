'use strict';

const fs = require('node:fs');
const path = require('node:path');

/**
 * Reads the frontmatter `description` from a M.A.T.E. SKILL.md or workflow markdown file,
 * folding multi-line YAML (`>-`) blocks into a single line.
 */
function extractFrontmatterDescription(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)---\r?\n/);
  if (!match) return '';
  const lines = match[1].split(/\r?\n/);
  const parts = [];
  let inDescription = false;
  for (const line of lines) {
    const keyMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (keyMatch) {
      inDescription = keyMatch[1] === 'description';
      if (inDescription) {
        const inline = keyMatch[2].trim();
        if (inline && !['>-', '>', '|', '|-'].includes(inline)) {
          parts.push(inline);
        }
      }
      continue;
    }
    if (inDescription && /^\s+/.test(line)) {
      const trimmed = line.trim();
      if (trimmed) parts.push(trimmed);
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Writes an OpenCode slash command from a M.A.T.E. skill/workflow markdown file.
 * OpenCode uses the file body as the prompt template and reads `description` from frontmatter.
 */
function writeOpenCodeCommand(srcPath, destPath) {
  const raw = fs.readFileSync(srcPath, 'utf8');
  const body = raw.replace(/^---[\s\S]*?---\r?\n/, '').trim();
  const fallbackName = path.basename(path.dirname(srcPath));
  const description =
    extractFrontmatterDescription(raw) || `M.A.T.E. Method (${fallbackName}) instructions`;
  const content = ['---', 'description: >-', `  ${description}`, '---', '', body, ''].join('\n');
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, content, 'utf8');
  return true;
}

module.exports = {
  extractFrontmatterDescription,
  writeOpenCodeCommand,
};
