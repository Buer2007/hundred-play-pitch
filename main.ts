import fs from 'node:fs';

const lines = [
  'Name: Last Bell Ferry',
  'Hook: Each crossing, your passengers change names, and the bell tells the truth only once.',
  'Core loop: Read a ticket, ring the bell to expose one real name, then steer the ferry to the bank that name points to before fog hides the pier.',
  'Why replay: Every crossing reshuffles which name belongs to which bank and who lies, so a hundred runs are new deductions, never memorized routes.'
];
const pitch = lines.join('\n');
const hook = lines[1].slice('Hook: '.length);

if (hook.length > 160) {
  throw new Error(`hook length ${hook.length} exceeds 160`);
}
if (pitch.length < 1 || pitch.length > 800) {
  throw new Error(`pitch length ${pitch.length} outside 1..800`);
}
if (lines.length !== 4) {
  throw new Error('pitch must be exactly four lines');
}

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', pitch, 'utf8');
