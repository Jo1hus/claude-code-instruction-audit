export const sample = {
  input: '# Project instructions\n\nUse npm test for local checks.\n\n## Testing\n- [ ] Add fixture coverage\n\n## Testing\nExplain which checks passed.\n',
};
export const extension = 'json';

export function run(input) {
  if (!input.trim()) throw new Error('Paste a CLAUDE.md file.');
  const lines = input.replace(/\r\n?/g, '\n').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const findings = [];
  const headings = new Map();
  let fence;
  let blockStart = 1;
  function checkSection(last) {
    if (last - blockStart + 1 > 80) findings.push({ line: blockStart, code: 'long-section' });
  }
  lines.forEach((line, index) => {
    const n = index + 1;
    const marker = line.match(/^ {0,3}([~]{3,}|[\x60]{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length
               && !line.slice(marker[0].length).trim()) fence = undefined;
      return;
    }
    if (fence) return;
    const heading = line.match(/^ {0,3}#{1,6}[ \t]+(.+?)\s*#*\s*$/);
    if (heading) {
      checkSection(n - 1);
      blockStart = n;
      const key = heading[1].trim().toLowerCase();
      if (headings.has(key)) findings.push({ line: n, code: 'duplicate-heading', firstLine: headings.get(key) });
      else headings.set(key, n);
    }
    if (/^\s*[-*+]\s+\[ \]\s+/.test(line)) findings.push({ line: n, code: 'open-checkbox' });
  });
  checkSection(lines.length);
  if (fence) findings.push({ line: lines.length, code: 'unclosed-fence' });
  return JSON.stringify({ lines: lines.length, headings: headings.size, findings }, null, 2) + '\n';
}
