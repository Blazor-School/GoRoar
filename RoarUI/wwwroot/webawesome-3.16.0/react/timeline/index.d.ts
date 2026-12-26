import Component from '../../components/timeline/timeline.js';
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
declare const reactWrapper: import("@lit/react").ReactWebComponent<Component, {}>;
export default reactWrapper;
