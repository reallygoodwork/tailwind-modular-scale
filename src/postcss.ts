import postcss from 'postcss';
// Note: .js extensions required for ES modules - TypeScript doesn't rewrite import paths
import type { ModularScaleOptions } from './types.js';
import { transformModularScale } from './transform.js';

/**
 * Minimal PostCSS Root type
 */
interface PostCSSRoot {
  toString(): string;
  replaceWith(root: PostCSSRoot): void;
}

/**
 * PostCSS plugin that transforms TailwindCSS spacing utilities to use modular scaling.
 *
 * **Important**: This plugin must be placed AFTER `@tailwindcss/postcss` in your PostCSS config
 * plugins array to ensure it runs after TailwindCSS has generated its utilities.
 *
 * @example
 * ```ts
 * import tailwindcss from '@tailwindcss/postcss'
 * import modularScale from 'tailwindcss-modular-scale/postcss'
 *
 * export default {
 *   plugins: [
 *     tailwindcss(),
 *     modularScale({ scaleFactorVar: '--modular-scale' }),
 *   ],
 * }
 * ```
 */
interface PostCSSPlugin {
  (options?: ModularScaleOptions): {
    postcssPlugin: string;
    OnceExit: (root: PostCSSRoot) => void;
  };
  postcss: boolean;
}

const modularScalePostcss: PostCSSPlugin = (options = {}) => {
  return {
    postcssPlugin: 'tailwindcss-modular-scale',
    OnceExit(root: PostCSSRoot) {
      // Get the CSS as a string
      const css = root.toString();

      // Transform the CSS
      const transformed = transformModularScale(css, options);

      // If transformation changed something, replace the root content
      if (transformed !== css) {
        // Parse the transformed CSS and replace the root
        const newRoot = (postcss as any).parse(transformed);
        root.replaceWith(newRoot);
      }
    },
  };
};

modularScalePostcss.postcss = true;

export default modularScalePostcss;
