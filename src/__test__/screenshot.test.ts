import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { prepareUrl } from '../screenshot.js';
import { TestTile, TileMatrixIdentifier } from '../tiles.js';

const baseTile: TestTile = {
  name: 'test-tile',
  tileMatrix: TileMatrixIdentifier.Google,
  location: { lat: -41.289, lng: 174.777, z: 12 },
  tileSet: 'aerial',
};

describe('prepareUrl', () => {
  it('builds a basic url with default bearing and pitch', () => {
    const result = prepareUrl('https://basemaps.linz.govt.nz', baseTile);
    assert.equal(
      result,
      'https://basemaps.linz.govt.nz/?i=aerial&tileMatrix=WebMercatorQuad&debug=true&debug.screenshot=true#@-41.289,174.777,z12,b0,p0',
    );
  });

  it('includes optional style, terrain, hillshade, bearing, and pitch', () => {
    const tile: TestTile = {
      ...baseTile,
      tileMatrix: TileMatrixIdentifier.Nztm2000Quad,
      tileSet: 'topographic-v2',
      style: 'topolite-v2',
      terrain: 'LINZ-Terrain',
      hillshade: 'LINZ-Terrain',
      location: { lat: -39.303, lng: 174.058, z: 14, b: 45, p: 60 },
    };

    const result = prepareUrl('https://basemaps.linz.govt.nz', tile);
    assert.equal(
      result,
      'https://basemaps.linz.govt.nz/?i=topographic-v2&tileMatrix=NZTM2000Quad&style=topolite-v2&terrain=LINZ-Terrain&debug.terrain=LINZ-Terrain&debug.hillshade=LINZ-Terrain&debug=true&debug.screenshot=true#@-39.303,174.058,z14,b45,p60',
    );
  });

  it('allows baseUrl query params to override tileset and style and preserves config', () => {
    const tile: TestTile = { ...baseTile, style: 'topographic-v2' };

    const result = prepareUrl(
      'https://basemaps.linz.govt.nz/?i=health&style=custom-style&config=s3://bucket/config.json&ignored=123',
      tile,
    );
    assert.equal(
      result,
      'https://basemaps.linz.govt.nz/?i=health&tileMatrix=WebMercatorQuad&style=custom-style&config=s3%3A%2F%2Fbucket%2Fconfig.json&debug=true&debug.screenshot=true#@-41.289,174.777,z12,b0,p0',
    );
  });

  it('supports short s query param for style override, preferring style over s', () => {
    const withShort = prepareUrl('https://basemaps.linz.govt.nz/?s=topolite-v2', {
      ...baseTile,
      style: 'topographic-v2',
    });
    assert.equal(new URL(withShort).searchParams.get('style'), 'topolite-v2');

    const withBoth = prepareUrl('https://basemaps.linz.govt.nz/?style=aerial&s=topolite-v2', {
      ...baseTile,
      style: 'topographic-v2',
    });
    assert.equal(new URL(withBoth).searchParams.get('style'), 'aerial');
  });
});

