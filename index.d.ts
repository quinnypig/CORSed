/**
 * CORSed - TypeScript Declarations
 *
 * These types are provided as a courtesy.
 * They won't help you. Nothing will help you.
 */

declare module 'corsed' {
  interface CORSedConfig {
    /** Probability of CORS error (0-1). Default: 0.5. Set higher for maximum pain. */
    probability?: number;

    /** Silence console output. But can you silence the screaming in your head? */
    silent?: boolean;

    /** Delay range in ms before error. Anticipation makes the suffering sweeter. */
    delay?: {
      min: number;
      max: number;
    };

    /** Even successful requests can be blocked. Because why not? */
    affectSuccessful?: boolean;

    /**
     * Chaos mode:
     * - 'random': Pure chaos (default)
     * - 'always': Every request fails
     * - 'never': Lies. It will still fail sometimes.
     * - 'fibonacci': Fails on fibonacci-numbered requests
     * - 'lunar': Based on... lunar vibes
     */
    mode?: 'random' | 'always' | 'never' | 'fibonacci' | 'lunar';

    /** How much worse things get over time. Default: 1 */
    frustrationMultiplier?: number;

    /** Same request, different result. Maximum gaslighting. */
    gaslightMode?: boolean;
  }

  interface CORSedStats {
    /** Number of requests made (and potentially ruined) */
    requestCount: number;

    /** Your current frustration level (increases over time) */
    frustrationLevel: number;

    /** Current probability of CORS error */
    currentProbability: number;

    /** A message just for you */
    message: string;
  }

  interface CORSed {
    /**
     * Configure CORSed behavior.
     * @param options - Your vain attempt to control the chaos
     * @returns CORSed instance for chaining
     */
    configure(options: CORSedConfig): CORSed;

    /**
     * Get current configuration.
     * @returns Current config (knowing won't help)
     */
    getConfig(): CORSedConfig;

    /**
     * Reset internal state.
     * @returns CORSed instance for chaining
     */
    reset(): CORSed;

    /**
     * Get statistics about your suffering.
     * @returns Stats object
     */
    getStats(): CORSedStats;

    /**
     * Temporarily disable CORSed.
     * Your requests will work. But will YOU?
     * @returns CORSed instance for chaining
     */
    disable(): CORSed;

    /**
     * Re-enable CORSed after disabling.
     * Welcome back to the chaos.
     * @returns CORSed instance for chaining
     */
    enable(): CORSed;

    /**
     * Pray for mercy.
     * (Spoiler: There is no mercy)
     * @returns CORSed instance for chaining
     */
    pray(): CORSed;

    /**
     * Make a sacrifice to appease CORS.
     * @param offering - 'coffee' or 'developer' are the only accepted offerings
     * @returns CORSed instance for chaining
     */
    sacrifice(offering: 'coffee' | 'developer' | string): CORSed;

    /**
     * Generate a scapegoat for your CORS errors.
     * Very useful in sprint retrospectives.
     * @returns CORSed instance for chaining
     */
    blame(): CORSed;

    /**
     * MAXIMUM CHAOS MODE.
     * Not recommended. Highly recommended.
     * @returns CORSed instance for chaining
     */
    unleash(): CORSed;

    /** Version number. Significant. */
    readonly version: '6.6.6';

    /** Words to live by. */
    readonly motto: string;
  }

  const corsed: CORSed;
  export default corsed;
  export { corsed as CORSed };
}

declare global {
  interface Window {
    CORSed: import('corsed').CORSed;
  }

  var CORSed: import('corsed').CORSed;
}
