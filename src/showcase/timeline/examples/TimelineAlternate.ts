import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineOpposite,
  TimelineSeparator,
  TimelineTitle
} from "#ui/timeline"

const history = [
  { year: "2019", title: "Founded", body: "Two people and a spare room in Lisbon." },
  { year: "2021", title: "First 1,000 customers", body: "Mostly small studios and agencies." },
  { year: "2023", title: "Series A", body: "A team of 40 across three time zones." },
  { year: "2025", title: "Opened Oslo office", body: "Our first office outside Portugal." }
]

export const TimelineAlternate = Html.component({
  name: "TimelineAlternate",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Timeline(h, { align: "alternate", class: "w-full max-w-md" }).attr("aria-label", "Our story").children(
      history.map(({ body, title, year }) =>
        TimelineItem(h).children(
          TimelineOpposite(h).children(year),
          TimelineSeparator(h).children(TimelineDot(h, { tone: "brand" }), TimelineConnector(h)),
          TimelineContent(h).children(TimelineTitle(h).children(title), TimelineBody(h).children(body))
        )
      )
    )
})
