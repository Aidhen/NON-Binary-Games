import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import manifest from './manifest';

describe('manifest', () => {
  const result = manifest();

  it('names the app and starts at the home page', () => {
    expect(result.name).toBe('(non)BinaryGames');
    expect(result.short_name).toBeTruthy();
    expect(result.start_url).toBe('/');
  });

  it('uses the colours of the light theme', () => {
    expect(result.background_color).toBe('#f3f0f7');
    expect(result.theme_color).toBe('#f3f0f7');
  });

  it('lists a maskable icon of 512 px and every icon file exists in public', () => {
    const icons = result.icons ?? [];
    expect(icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'maskable')).toBe(true);
    for (const icon of icons) expect(existsSync(join(__dirname, '../../public', icon.src))).toBe(true);
  });
});
