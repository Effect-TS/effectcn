import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineSeparator,
  TimelineTime,
  TimelineTitle
} from "#ui/timeline"

const events = [
  { id: "e8", title: "Invoice #1042 paid", time: "Today" },
  { id: "e7", title: "Invoice #1042 sent to Linus Berg", time: "Yesterday" },
  { id: "e6", title: "Plan changed to Team", time: "Mar 2" },
  { id: "e5", title: "Seat added for Grace Okafor", time: "Feb 26" },
  { id: "e4", title: "Card ending 4242 updated", time: "Feb 14" },
  { id: "e3", title: "Invoice #1031 paid", time: "Feb 1" },
  { id: "e2", title: "Trial converted to Pro", time: "Jan 18" },
  { id: "e1", title: "Workspace created", time: "Jan 4" }
]

const collapsedCount = 3

const TimelineLoadMoreMessage = UiSchema.TaggedEnum({ ToggledHistory: {} })

export const TimelineLoadMore = Html.component({
  name: "TimelineLoadMore",
  model: Schema.Struct({ expanded: Schema.Boolean }),
  message: TimelineLoadMoreMessage
}).make({
  init: () => ({ expanded: false }),
  update: {
    ToggledHistory: ($) => $.evolve({ expanded: !$.model.expanded })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      Timeline(h).attrs({ id: "timeline-load-more-list", "aria-label": "Billing history" }).children(
        (model.expanded ? events : events.slice(0, collapsedCount)).map(({ id, time, title }) =>
          TimelineItem(h).key(id).children(
            TimelineSeparator(h).children(TimelineDot(h), TimelineConnector(h)),
            TimelineContent(h, { class: "pb-4" }).children(
              TimelineHeader(h).children(TimelineTitle(h, { class: "font-normal" }).children(title), TimelineTime(h).children(time))
            )
          )
        )
      ),
      h.div.class("pl-3").children(
        Button(h, { variant: "ghost", size: "sm", onPress: TimelineLoadMoreMessage.ToggledHistory() })
          .attrs({ "aria-expanded": `${model.expanded}`, "aria-controls": "timeline-load-more-list" })
          .children(model.expanded ? "Show less" : `Show ${events.length - collapsedCount} more`)
      )
    )
})
