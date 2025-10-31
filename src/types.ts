/**
 * Configuration options for the modular scale plugin
 */
export interface ModularScaleOptions {
  /**
   * Name of the CSS variable that holds the modular scale factor
   * @default '--modular-scale'
   */
  scaleFactorVar?: string;

  /**
   * Name of the CSS variable that holds the base spacing value
   * @default '--spacing'
   */
  spacingVar?: string;

  /**
   * Enable or disable the transformation
   * @default true
   */
  enabled?: boolean;
}

/**
 * Default plugin options
 */
export const DEFAULT_OPTIONS: Required<ModularScaleOptions> = {
  scaleFactorVar: '--modular-scale',
  spacingVar: '--spacing',
  enabled: true,
};
