import WebAwesomeElement from '../../internal/webawesome-element.js';
import '../timeline-item/timeline-item.js';
/**
 * @summary Timelines lay out a chronological list of events, such as an order history, activity feed, or changelog.
 * @documentation https://webawesome.com/docs/components/timeline
 * @status experimental
 * @since 3.16
 *
 * @dependency wa-timeline-item
 *
 * @slot - One or more `<wa-timeline-item>` elements.
 *
 * @csspart timeline - The ordered list that lays out the items.
 *
 * @cssstate stacked - Applied while the items are laid out in a column, whether by orientation="vertical" or because an
 *  auto timeline is too narrow for a row.
 *
 * @cssproperty [--gap=var(--wa-space-l)] - The space between items. Connectors are sized from this value, so set it
 *  here instead of setting `gap` on the `timeline` part. Use a length such as `0px`, not a bare `0`, to remove it.
 * @cssproperty [--marker-size=1em] - The size of a marker with no icon. Usually set here so every item matches.
 * @cssproperty [--icon-marker-size=2em] - The size of a marker whose item has content in its icon slot, such as an icon
 *  or avatar. Usually set here so every item matches.
 * @cssproperty [--connector-color=var(--wa-color-neutral-fill-normal)] - The color of the connector line.
 * @cssproperty [--connector-width=var(--wa-border-width-m)] - The thickness of the connector line, in either
 *  orientation.
 * @cssproperty [--connector-gap=0.35em] - The gap between a marker's edge and the connector line. Use a length such
 *  as `0px`, not a bare `0`, to remove it.
 *
 * @ssr - During SSR, `<wa-timeline>` can't reach its items, so each item renders with the default start placement and
 *  start alignment until it hydrates. The list itself follows `orientation` and `marker-placement` right away, so a
 *  horizontal or alternating timeline doesn't lay out correctly until then. A server-rendered alternating timeline also
 *  starts out alternating and only stacks after it hydrates, if it's too narrow. A server-rendered `auto` timeline is
 *  a column until it hydrates and measures its width.
 */
export default class WaTimeline extends WebAwesomeElement {
    static css: import("lit").CSSResult[];
    private resizeObserver?;
    private isAlternateTooNarrow;
    private hasRoomForRow;
    /**
     * The timeline's layout direction. `auto` lays the items out in a row when there's room and in a column when the
     * timeline is too narrow. It measures in the browser, so a server-rendered `auto` timeline starts as a column.
     * `vertical` stays the default.
     */
    orientation: 'horizontal' | 'vertical' | 'auto';
    /**
     * Which side of each item's content the marker sits on. `start` puts the marker before the content and `end` puts
     * it after. `alternate` switches sides on every other item, so the rail runs down the middle. An alternating timeline
     * narrower than 30em lays every item out like `start` until it has room. Only applies while the timeline is laid out
     * as a column.
     */
    markerPlacement: 'start' | 'end' | 'alternate';
    /**
     * Where the marker sits along its item. `start` lines it up with the first line of text. `center` centers it on the
     * item's full height and runs the connector behind it as one line, which suits cards. Only applies while the
     * timeline is laid out as a column.
     */
    markerAlignment: 'start' | 'center';
    /** A label that describes the timeline to assistive devices. Especially useful when more than one is on the page. */
    label: string;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private handleSlotChange;
    private getAllItems;
    /**
     * Decides the layout at the given width. An auto timeline needs about 10em between each pair of items to be a row.
     * Below 30em, the columns on either side of an alternating timeline's rail get too narrow to read.
     */
    private resolveLayout;
    private isLaidOutVertically;
    private isAlternating;
    /** Hands each item its layout as `data-wa-timeline-*` attributes. */
    private syncItems;
    handleLayoutChange(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'wa-timeline': WaTimeline;
    }
}
