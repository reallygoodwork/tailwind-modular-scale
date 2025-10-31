/**
 * TailwindCSS v4 Modular Scale Plugin
 *
 * Automatically transforms spacing utilities to use exponential modular scaling.
 *
 * @packageDocumentation
 */

// Note: Import paths use .js extensions even though source files are .ts
// This is required for ES modules - TypeScript doesn't rewrite import paths,
// so imports must match the compiled output (which will be .js files)
export { transformModularScale } from './transform.js';
export type { ModularScaleOptions } from './types.js';

// Re-export plugins for convenience
export { default as vite } from './vite.js';
export { default as postcss } from './postcss.js';
