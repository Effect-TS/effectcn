import type { Showcase } from "#lib/showcase"
import source from "../../ui/timeline.ts?code"
import { TimelineAlternate } from "./examples/TimelineAlternate.ts"
import timelineAlternateCode from "./examples/TimelineAlternate.ts?code"
import { TimelineAvatars } from "./examples/TimelineAvatars.ts"
import timelineAvatarsCode from "./examples/TimelineAvatars.ts?code"
import { TimelineBasic } from "./examples/TimelineBasic.ts"
import timelineBasicCode from "./examples/TimelineBasic.ts?code"
import { TimelineHorizontal } from "./examples/TimelineHorizontal.ts"
import timelineHorizontalCode from "./examples/TimelineHorizontal.ts?code"
import { TimelineLoadMore } from "./examples/TimelineLoadMore.ts"
import timelineLoadMoreCode from "./examples/TimelineLoadMore.ts?code"
import { TimelineStatus } from "./examples/TimelineStatus.ts"
import timelineStatusCode from "./examples/TimelineStatus.ts?code"

export const showcase: Showcase = {
  slug: "timeline",
  name: "Timeline",
  kind: "element",
  description: "A list of events in time order, each with a marker on a line, a title, a time and details.",
  source,
  examples: [
    {
      id: "basic",
      title: "Activity feed",
      description: "Icon markers, a title, a time and a line of detail.",
      code: timelineBasicCode,
      render: (h) => TimelineBasic(h, {})
    },
    {
      id: "avatars",
      title: "With avatars",
      description: "Who did what, with comments in a box.",
      code: timelineAvatarsCode,
      render: (h) => TimelineAvatars(h, {})
    },
    {
      id: "status",
      title: "Status colours",
      description: "Success, warning and failure markers for a deploy history.",
      code: timelineStatusCode,
      render: (h) => TimelineStatus(h, {})
    },
    {
      id: "horizontal",
      title: "Horizontal",
      description: "Milestones along a row, the reached ones in the brand colour.",
      code: timelineHorizontalCode,
      render: (h) => TimelineHorizontal(h, {})
    },
    {
      id: "alternate",
      title: "Alternating sides",
      description: "Entries switch sides of the line, with the year across from each.",
      code: timelineAlternateCode,
      render: (h) => TimelineAlternate(h, {})
    },
    {
      id: "load-more",
      title: "Show more",
      description: "The newest entries first, the rest behind a button.",
      code: timelineLoadMoreCode,
      render: (h) => TimelineLoadMore(h, {})
    }
  ]
}
