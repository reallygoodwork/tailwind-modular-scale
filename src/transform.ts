// Note: .js extensions required for ES modules - TypeScript doesn't rewrite import paths
import type { ModularScaleOptions } from './types.js';
import { DEFAULT_OPTIONS } from './types.js';

/**
 * Escapes special regex characters in a string to be used in a regex pattern
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Transforms CSS spacing calculations from linear to exponential modular scaling.
 *
 * Replaces: `calc(var(--spacing) * <number>)`
 * With: `calc(var(--spacing) * pow(var(--modular-scale), <number>))`
 *
 * @param css - The CSS content to transform
 * @param options - Configuration options
 * @returns Transformed CSS content
 */
export function transformModularScale(
  css: string,
  options: ModularScaleOptions = {}
): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  // If disabled, return original CSS
  if (!opts.enabled) {
    return css;
  }

  // Escape CSS variable names for use in regex
  const escapedSpacingVar = escapeRegex(opts.spacingVar);

  // Pattern to match: calc(var(--spacing) * <number>)
  // Supports:
  // - Optional whitespace around the * operator
  // - Positive and negative numbers (including decimals)
  // - Multiple spacing calculations in the same CSS rule
  //
  // Regex breakdown:
  // - calc\( - literal "calc("
  // - var\(...\) - CSS variable reference
  // - \s* - optional whitespace
  // - \* - multiplication operator
  // - \s* - optional whitespace
  // - (-?[\d.]+) - capture group for the number (supports negative and decimal)
  // - \) - closing parenthesis
  const pattern = new RegExp(
    `calc\\(var\\(${escapedSpacingVar}\\)\\s*\\*\\s*(-?[\\d.]+)\\)`,
    'g'
  );

  // Replace each match with the modular scale version
  // Use consistent spacing in output for readability
  return css.replace(pattern, (match, number) => {
    return `calc(var(${opts.spacingVar}) * pow(var(${opts.scaleFactorVar}), ${number}))`;
  });
}
