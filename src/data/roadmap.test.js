import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHASES } from './roadmap.js';

const LINK = /\[[^\]]+\]\(https:\/\/[^)\s]+\)/g;
const noBrokenLinks = (line) => assert.ok(!line.replace(LINK, '').includes(']('), `Broken link: ${line}`);

test('every topic has a Best resource and well-formed https links', () => {
  PHASES.forEach((ph) => {
    ph.topics.forEach(([, title, , resources = []]) => {
      assert.ok(resources.some((r) => r.startsWith('**Best')), `No Best resource: ${ph.name} / ${title}`);
      resources.forEach(noBrokenLinks);
    });
    if (ph.refs) noBrokenLinks(ph.refs);
  });
});
