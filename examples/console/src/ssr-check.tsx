import assert from 'node:assert/strict';
import { render } from './entry-server';

const html = render();

assert.match(html, /Kavo Console/u);
assert.match(html, /data-kavo-button/u);
assert.match(html, /<table/u);

console.log(`SSR rendered ${html.length} characters with Kavo markup.`);
