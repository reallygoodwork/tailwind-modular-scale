// Note: .js extensions required for ES modules - TypeScript doesn't rewrite import paths
import type { ModularScaleOptions } from './types.js';
import { transformModularScale } from './transform.js';

/**
 * Minimal Vite Plugin type definition
 */
interface VitePlugin {
  name: string;
  enforce?: 'pre' | 'post';
  transform?: (code: string, id: string) => { code: string; map?: any } | null | undefined;
  [key: string]: any;
}

/**
 * Vite plugin that transforms TailwindCSS spacing utilities to use modular scaling.
 *
 * **Important**: This plugin must be placed AFTER `@tailwindcss/vite` in your Vite config
 * plugins array to ensure it runs after TailwindCSS has generated its utilities.
 *
 * @example
 * ```ts
 * import tailwindcss from '@tailwindcss/vite'
 * import modularScale from 'tailwindcss-modular-scale/vite'
 *
 * export default {
 *   plugins: [
 *     tailwindcss(),
 *     modularScale({ scaleFactorVar: '--modular-scale' }),
 *   ],
 * }
 * ```
 */
export default function modularScaleVite(
  options: ModularScaleOptions = {}
): VitePlugin {
  return {
    name: 'tailwindcss-modular-scale',
    enforce: 'post', // Run after TailwindCSS (which uses default enforce)
    transform(code: string, id: string) {
      // Only process CSS files
      // Handle various CSS file patterns in Vite:
      // - Direct CSS imports: style.css
      // - CSS with query params: style.css?inline
      // - CSS modules: style.module.css
      if (!id.match(/\.css($|\?)/)) {
        return null;
      }

      // Transform the CSS content
      const transformed = transformModularScale(code, options);

      // Only return if transformation changed something
      if (transformed !== code) {
        return {
          code: transformed,
          map: null, // Source maps handled by Vite
        };
      }

      return null;
    },
  };
}
