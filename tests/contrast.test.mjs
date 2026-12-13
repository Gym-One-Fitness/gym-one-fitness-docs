import assert from 'node:assert/strict';
import test from 'node:test';
import tokens from '../design/tokens.json' with { type: 'json' };

function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const c = Number.parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const theme of ['light', 'dark']) {
  test(`${theme} text, controls and focus contrast`, t => {
    const colours = tokens.themes[theme];
    function check(foreground, background, minimum) {
      const a = luminance(colours[foreground]);
      const b = luminance(colours[background]);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const label = `${foreground} on ${background} = ${ratio.toFixed(2)}:1`;
      t.diagnostic(label);
      assert.ok(ratio >= minimum, label);
    }

    for (const background of ['canvas', 'surface']) {
      for (const text of ['text', 'muted', 'action', 'pressed', 'error']) {
        check(text, background, 4.5);
      }
      check('focus', background, 3);
      check('border', background, 3);
    }
    check('onAction', 'action', 4.5);
    check('onAction', 'pressed', 4.5);
  });
}
