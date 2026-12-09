import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineSeparator,
  TimelineTime,
  TimelineTitle
} from "#ui/timeline"

const icons = {
  opened: "M12 8v8M8 12h8",
  commit: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 12h6M15 12h6",
  comment: "M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z",
  merged: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"
} as const

const events: ReadonlyArray<{ icon: keyof typeof icons; title: string; time: string; datetime: string; body: string }> = [
  { icon: "opened", title: "Pull request opened", time: "Mon 09:12", datetime: "2026-03-09T09:12", body: "Add keyboard support to the date range picker." },
  { icon: "commit", title: "3 commits pushed", time: "Mon 11:40", datetime: "2026-03-09T11:40", body: "Arrow keys move the range end; Shift extends it." },
  { icon: "comment", title: "Review comment", time: "Tue 08:05", datetime: "2026-03-10T08:05", body: "Can Page Up jump a month? Otherwise looks good." },
  { icon: "merged", title: "Merged into main", time: "Tue 14:30", datetime: "2026-03-10T14:30", body: "Released in 2.4.0." }
]

export const TimelineBasic = Html.component({
  name: "TimelineBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Timeline(h, { class: "w-full max-w-sm" }).attr("aria-label", "Pull request activity").children(
      events.map(({ body, datetime, icon, time, title }) =>
        TimelineItem(h).children(
          TimelineSeparator(h).children(
            TimelineDot(h, { variant: "icon", tone: icon === "merged" ? "brand" : "default" }).children(
              h.el("svg")
                .attrs({
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
                .children(h.el("path").attr("d", icons[icon]))
            ),
            TimelineConnector(h)
          ),
          TimelineContent(h).children(
            TimelineHeader(h).children(
              TimelineTitle(h).children(title),
              TimelineTime(h).attr("datetime", datetime).children(time)
            ),
            TimelineBody(h).children(body)
          )
        )
      )
    )
})
