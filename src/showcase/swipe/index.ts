import type { Showcase } from "#lib/showcase"
import source from "../../ui/swipe.ts?code"
import { SwipeBanner } from "./examples/SwipeBanner.ts"
import swipeBannerCode from "./examples/SwipeBanner.ts?code"
import { SwipeDirections } from "./examples/SwipeDirections.ts"
import swipeDirectionsCode from "./examples/SwipeDirections.ts?code"
import { SwipeEventLog } from "./examples/SwipeEventLog.ts"
import swipeEventLogCode from "./examples/SwipeEventLog.ts?code"
import { SwipeListRows } from "./examples/SwipeListRows.ts"
import swipeListRowsCode from "./examples/SwipeListRows.ts?code"
import { SwipeNotifications } from "./examples/SwipeNotifications.ts"
import swipeNotificationsCode from "./examples/SwipeNotifications.ts?code"

export const showcase: Showcase = {
  slug: "swipe",
  name: "Swipe",
  description: "A mount that lets a finger, pen or mouse swipe banners, notifications and list rows away.",
  kind: "module",
  source,
  examples: [
    {
      id: "notifications",
      title: "Notifications",
      description:
        "Swipe a card left or right to dismiss it. A short, slow drag springs back; the close button gives the keyboard the same exit.",
      code: swipeNotificationsCode,
      render: (h) => SwipeNotifications(h, {})
    },
    {
      id: "list-rows",
      title: "List rows with actions",
      description:
        "The direction picks the action: right archives, left deletes, with labels uncovered under the row and an Undo that renders it again under a new key.",
      code: swipeListRowsCode,
      render: (h) => SwipeListRows(h, {})
    },
    {
      id: "banner",
      title: "Banner",
      description: "One direction, up. Movement the other way is damped, and the page keeps its sideways pan.",
      code: swipeBannerCode,
      render: (h) => SwipeBanner(h, {})
    },
    {
      id: "directions",
      title: "Directions",
      description: "Each tile allows one direction and exits that way. A drag along the other axis is dropped.",
      code: swipeDirectionsCode,
      render: (h) => SwipeDirections(h, {})
    },
    {
      id: "event-log",
      title: "Events and distance",
      description: "Started, Cancelled and Dismissed as the mount reports them, with distance raised to 120px.",
      code: swipeEventLogCode,
      render: (h) => SwipeEventLog(h, {})
    }
  ],
  props: [
    {
      name: "directions",
      type: "ReadonlyArray<\"up\" | \"down\" | \"left\" | \"right\">",
      description: "The directions a swipe can dismiss in. An empty array turns swiping off, as while an element exits."
    },
    { name: "distance", type: "number", description: "The drag in px that dismisses on release. 40 by default." },
    {
      name: "velocity",
      type: "number",
      description: "The speed in px/ms that dismisses a drag of at least 10px that falls short of distance. 0.5 by default."
    },
    {
      name: "variant",
      type: "\"plain\" | \"row\" | \"card\" | \"banner\"",
      description: "An option of swipeVariants: the look of the moving element."
    }
  ],
  events: [
    { name: "Started", description: "The drag moved 6px and locked to an axis that one of the directions uses." },
    {
      name: "Cancelled",
      description: "The swipe ended without a dismissal: too short and too slow, the wrong way, or a lost pointer. The element goes back."
    },
    {
      name: "Dismissed",
      description: "{ direction }: the release dismissed. Remove the element after its exit transition."
    }
  ],
  dataAttributes: [
    {
      name: "--swipe-movement-x, --swipe-movement-y",
      description: "CSS variables in px, written inline while dragging and kept after a dismissal."
    },
    { name: "data-swipe-direction", description: "Written by the mount on a dismissal, until the next swipe starts." },
    { name: "data-swiping", description: "Not written by the mount: render it from Started and the two ends." }
  ]
}
