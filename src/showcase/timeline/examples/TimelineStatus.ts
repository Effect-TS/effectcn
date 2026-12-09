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
  TimelineTitle,
  type TimelineTone
} from "#ui/timeline"

const statuses = {
  ready: { tone: "success", label: "Ready", text: "text-success", icon: "M5 12.5l4.5 4.5L19 7.5" },
  slow: { tone: "warning", label: "Ready, slow build", text: "text-warning", icon: "M12 7v5l3 2" },
  failed: { tone: "destructive", label: "Failed", text: "text-destructive", icon: "M7 7l10 10M17 7L7 17" }
} as const satisfies Record<string, { tone: TimelineTone; label: string; text: string; icon: string }>

const deploys: ReadonlyArray<{ id: string; status: keyof typeof statuses; commit: string; time: string; note: string }> = [
  { id: "d4", status: "ready", commit: "Fix invoice totals rounding", time: "12:04", note: "Built in 41s, promoted to production." },
  { id: "d3", status: "failed", commit: "Upgrade the image pipeline", time: "11:37", note: "Build failed: missing environment variable IMAGE_CDN_URL." },
  { id: "d2", status: "slow", commit: "Add the usage chart", time: "10:52", note: "Built in 6m 12s, well above the 2 minute average." },
  { id: "d1", status: "ready", commit: "Copy changes on pricing", time: "09:18", note: "Built in 38s." }
]

export const TimelineStatus = Html.component({
  name: "TimelineStatus",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Timeline(h, { class: "w-full max-w-sm" }).attr("aria-label", "Deployments").children(
      deploys.map(({ commit, note, status, time }) =>
        TimelineItem(h).children(
          TimelineSeparator(h).children(
            TimelineDot(h, { variant: "icon", tone: statuses[status].tone }).children(
              h.el("svg")
                .attrs({
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2.5",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
                .children(h.el("path").attr("d", statuses[status].icon))
            ),
            TimelineConnector(h)
          ),
          TimelineContent(h).children(
            TimelineHeader(h).children(
              TimelineTitle(h).children(commit),
              TimelineTime(h).children(time)
            ),
            h.span.class(`text-xs font-medium ${statuses[status].text}`).children(statuses[status].label),
            TimelineBody(h).children(note)
          )
        )
      )
    )
})
