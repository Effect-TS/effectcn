import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineSeparator,
  TimelineTime,
  TimelineTitle
} from "#ui/timeline"

const milestones = [
  { title: "Kickoff", time: "Jan 12", body: "Scope and team agreed.", done: true },
  { title: "Design review", time: "Feb 3", body: "Flows signed off.", done: true },
  { title: "Beta", time: "Mar 17", body: "200 workspaces invited.", done: false },
  { title: "Launch", time: "Apr 28", body: "Public release.", done: false }
]

export const TimelineHorizontal = Html.component({
  name: "TimelineHorizontal",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Timeline(h, { orientation: "horizontal", class: "max-w-2xl" }).attr("aria-label", "Roadmap").children(
      milestones.map(({ body, done, time, title }) =>
        TimelineItem(h).children(
          TimelineSeparator(h).children(
            TimelineDot(h, { tone: done ? "brand" : "default" }),
            TimelineConnector(h)
          ),
          TimelineContent(h).children(
            TimelineTime(h).children(time),
            TimelineTitle(h).children(title),
            TimelineBody(h).children(body)
          )
        )
      )
    )
})
