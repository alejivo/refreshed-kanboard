'use strict';

const { describe, test } = require('node:test');
const assert = require('node:assert/strict');

const {
  resolveTheme,
  nextTheme,
  resolveSidebarMode,
  toggleSidebarMode,
} = require('../Assets/js/theme.js');

describe('resolveTheme', () => {
  test('passes through light and dark', () => {
    assert.equal(resolveTheme('light'), 'light');
    assert.equal(resolveTheme('dark'), 'dark');
  });

  test('uses prefersDark for non-fixed themes', () => {
    assert.equal(resolveTheme('system', true), 'dark');
    assert.equal(resolveTheme('system', false), 'light');
    assert.equal(resolveTheme(undefined, true), 'dark');
  });
});

describe('nextTheme', () => {
  test('toggles between light and dark', () => {
    assert.equal(nextTheme('light'), 'dark');
    assert.equal(nextTheme('dark'), 'light');
    assert.equal(nextTheme('system'), 'dark');
  });
});

describe('resolveSidebarMode', () => {
  test('passes through collapsed; otherwise expanded', () => {
    assert.equal(resolveSidebarMode('expanded'), 'expanded');
    assert.equal(resolveSidebarMode('collapsed'), 'collapsed');
    assert.equal(resolveSidebarMode('wide'), 'expanded');
  });
});

describe('toggleSidebarMode', () => {
  test('swaps expanded and collapsed', () => {
    assert.equal(toggleSidebarMode('expanded'), 'collapsed');
    assert.equal(toggleSidebarMode('collapsed'), 'expanded');
  });
});