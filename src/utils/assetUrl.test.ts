import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetPath } from './assetUrl';

test('resolveAssetPath resolves root, relative, and GitHub Pages subpath bases cleanly', () => {
  assert.equal(
    resolveAssetPath('/assets/aistudio/image_1a43a17a.png', '/'),
    '/assets/aistudio/image_1a43a17a.png'
  );
  assert.equal(
    resolveAssetPath('/src/assets/images/hero.jpg', './'),
    './src/assets/images/hero.jpg'
  );
  assert.equal(
    resolveAssetPath('assets/aistudio/image_1a43a17a.png', '/Amirmedss/'),
    '/Amirmedss/assets/aistudio/image_1a43a17a.png'
  );
  assert.equal(
    resolveAssetPath('/src/assets/images/hero.jpg', '/Amirmedss'),
    '/Amirmedss/src/assets/images/hero.jpg'
  );
});
