import WebAwesomeElement from '../../internal/webawesome-element.js';
/**
 * @summary Ambiance pulls a color palette from the image inside it and shares the colors with its content as CSS custom
 *  properties. Use it to color a music player, product card, or profile header to match its image.
 * @documentation https://webawesome.com/docs/components/ambiance
 * @status experimental
 * @since 3.16
 *
 * @ssr - `<wa-ambiance>` reads the image in the browser, so the fallback colors show until it hydrates and the image
 *  loads.
 *
 * @slot - The content to color. The first `<img>` inside, at any depth, with the `data-ambiance-source` attribute is the
 *  color source. Without one, the first `<img>` is.
 *
 * @event wa-load - Emitted each time colors are extracted from the image.
 * @event wa-error - Emitted when the image fails to load or its pixels can't be read.
 *
 * @cssstate loaded - Applied once colors have been extracted from the image.
 * @cssstate error - Applied when the image fails to load or its pixels can't be read.
 *
 * @cssproperty [--ambiance-1=var(--wa-color-neutral-fill-quiet)] - The most common color in the image.
 * @cssproperty [--ambiance-2=var(--wa-color-neutral-fill-quiet)] - The second most common color in the image.
 * @cssproperty [--ambiance-3=var(--wa-color-neutral-fill-quiet)] - The third most common color in the image.
 * @cssproperty [--ambiance-4=var(--wa-color-neutral-fill-quiet)] - The fourth most common color in the image.
 * @cssproperty [--ambiance-5=var(--wa-color-neutral-fill-quiet)] - The fifth most common color in the image.
 * @cssproperty [--ambiance-on-1=var(--wa-color-neutral-on-quiet)] - Black or white, whichever has more contrast with `--ambiance-1`.
 * @cssproperty [--ambiance-on-2=var(--wa-color-neutral-on-quiet)] - Black or white, whichever has more contrast with `--ambiance-2`.
 * @cssproperty [--ambiance-on-3=var(--wa-color-neutral-on-quiet)] - Black or white, whichever has more contrast with `--ambiance-3`.
 * @cssproperty [--ambiance-on-4=var(--wa-color-neutral-on-quiet)] - Black or white, whichever has more contrast with `--ambiance-4`.
 * @cssproperty [--ambiance-on-5=var(--wa-color-neutral-on-quiet)] - Black or white, whichever has more contrast with `--ambiance-5`.
 * @cssproperty [--ambiance-accent=var(--wa-color-brand-fill-loud)] - The most vivid color that covers at least 2% of the image.
 * @cssproperty [--ambiance-on-accent=var(--wa-color-brand-on-loud)] - Black or white, whichever has more contrast with `--ambiance-accent`.
 * @cssproperty [--ambiance-lightest=var(--wa-color-neutral-95)] - The lightest color that covers at least 1% of the image.
 * @cssproperty [--ambiance-on-lightest=var(--wa-color-neutral-05)] - Black or white, whichever has more contrast with `--ambiance-lightest`.
 * @cssproperty [--ambiance-darkest=var(--wa-color-neutral-05)] - The darkest color that covers at least 1% of the image.
 * @cssproperty [--ambiance-on-darkest=var(--wa-color-neutral-95)] - Black or white, whichever has more contrast with `--ambiance-darkest`.
 */
export default class WaAmbiance extends WebAwesomeElement {
    static css: import("lit").CSSResult;
    private runId;
    private source;
    private finishedSrc;
    private colors;
    private named;
    private observer;
    /**
     * Set to `brand` to recolor brand components, focus rings, links, and form controls inside with the image's accent
     * color. Takes effect once colors are available.
     */
    recolor?: 'brand';
    /**
     * Up to five extracted colors, most common first. Each has `color` and `on` hex strings, where `on` is black or
     * white, and a `proportion` from 0 to 1 for how much of the image it covers. Empty until colors are available.
     */
    get palette(): {
        color: string;
        on: string;
        proportion: number;
    }[];
    /** The accent color, shaped like a palette entry. Null until colors are available. */
    get accent(): {
        color: string;
        on: string;
        proportion: number;
    } | null;
    /** The lightest color, shaped like a palette entry. Null until colors are available. */
    get lightest(): {
        color: string;
        on: string;
        proportion: number;
    } | null;
    /** The darkest color, shaped like a palette entry. Null until colors are available. */
    get darkest(): {
        color: string;
        on: string;
        proportion: number;
    } | null;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * Returns the first marked image inside, at any depth, or else the first image. Skips images that belong to a nested
     * ambiance.
     */
    private findSource;
    /**
     * Finds the current source and reads it if it has finished loading. Otherwise its load event reads it. Unrelated
     * changes to the content are ignored unless forced.
     */
    private checkSource;
    private handleImageLoad;
    private handleImageError;
    /** Runs the callback unless this image source already finished, so each load emits one event. */
    private finish;
    private extract;
    private read;
    /** Removes extracted colors so the defaults return. */
    private reset;
    private fail;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'wa-ambiance': WaAmbiance;
    }
}
