import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// When an icon changes, bump VERSION and both ?v= values in index.html, then update the hashes.
const VERSION = 2;
const ICONS = {
  'icon.svg': 'fcb526cbe64b0ca2eb9e97c13da5e9a6d68e1a49881b631dc52c9ebd317bbfe2',
  'apple-touch-icon.png': '62556bb26df573babe0f86f0c3495b65400eed29f6aa541a83a30f3e7561c274',
};

describe.each(Object.entries(ICONS))('%s', (file, expectedHash) => {
  it(`is unchanged since version ${VERSION}`, () => {
    const hash = createHash('sha256')
      .update(readFileSync(`public/${file}`))
      .digest('hex');
    expect(hash).toBe(expectedHash);
  });

  it('is linked with the current version', () => {
    expect(readFileSync('index.html', 'utf8')).toContain(`href="/${file}?v=${VERSION}"`);
  });
});
