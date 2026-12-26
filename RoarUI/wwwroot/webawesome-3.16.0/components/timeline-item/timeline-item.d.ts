import WebAwesomeElement from '../../internal/webawesome-element.js';
/**
 * @summary Timeline items represent a single entry inside a `<wa-timeline>`, such as one event in an order history or
 *  activity feed.
 * @documentation https://webawesome.com/docs/components/timeline-item
 * @status experimental
 * @since 3.16
 *
 * @slot - The item's main content, such as a title and description.
 * @slot opposite - Optional content shown on the opposite side of the rail from the main content, commonly a date or
 *  timestamp, such as a `<wa-format-date>` or `<wa-relative-time>`.
 * @slot icon - An element, such as `<wa-icon>` or `<wa-avatar>`, shown inside the marker. Icons are drawn at 40% of the
 *  marker's size, and an avatar fills the marker.
 *
 * @csspart timeline-item - The component's outer wrapper.
 * @csspart marker - The circular marker that marks the item's position on the timeline.
 * @csspart connector - The line connecting this item to its neighbors. Each item draws the half leading in and the
 *  half leading out, and both carry this part name.
 * @csspart content - The wrapper around the default slot.
 * @csspart opposite - The wrapper around the `opposite` slot.
 *
 * @cssproperty --marker-size - The size of the item's marker when its icon slot is empty. Inherited from
 *  `<wa-timeline>`, where it defaults to `1em`; set it here to change it for one item.
 * @cssproperty --icon-marker-size - The size of the item's marker when its icon slot has content, such as an icon or
 *  avatar. Inherited from `<wa-timeline>`, where it defaults to `2em`; set it here to change it for one item.
 * @cssproperty --connector-gap - The gap between this item's marker and its connector. Inherited from `<wa-timeline>`;
 *  set it here to change it for one item. Use a length such as `0px`, not a bare `0`, to remove it.
 *
 * @ssr - If you slot content into `opposite`, set the `with-opposite` attribute, otherwise the opposite column won't
 *  render until the item hydrates on the client. Likewise, if you slot content into `icon`, set the `with-icon`
 *  attribute, otherwise the marker draws at its smaller default size until the item hydrates.
 */
export default class WaTimelineItem extends WebAwesomeElement {
    static css: import("lit").CSSResult[];
    private readonly hasSlotController;
    /**
     * Colors the item's marker. Neutral items keep a quiet marker, so a variant stands out against them. The color is
     * cosmetic; pair it with an icon and a clear label when an entry needs to read as failed or flagged.
     */
    variant: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
    /**
     * Only required for SSR. Set to `true` if you're slotting in an `opposite` element, so the server-rendered markup
     * includes it before the component hydrates on the client.
     */
    withOpposite: boolean;
    /**
     * Only required for SSR. Set to `true` if you're slotting in an `icon` element, so the server-rendered markup sizes
     * the marker for it before the component hydrates on the client.
     */
    withIcon: boolean;
    role: string;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'wa-timeline-item': WaTimelineItem;
    }
}
