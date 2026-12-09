import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Badge, BadgeDot } from "#ui/badge"

const statuses = [
  { label: "Deployed", variant: "success", d: "M5 12l5 5 9-10" },
  { label: "Building", variant: "brand", d: "M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" },
  { label: "Needs review", variant: "warning", d: "M12 8v5M12 16.5v.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" },
  { label: "Failed", variant: "destructive", d: "M6 6l12 12M18 6L6 18" }
] as const

export const BadgeWithIcon = Html.component({
  name: "BadgeWithIcon",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-3").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2").children(
        ...statuses.map(({ d, label, variant }) =>
          Badge(h, { variant }).children(
            h.el("svg")
              .attrs({
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.5",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              })
              .children(h.el("path").attr("d", d)),
            label
          )
        )
      ),
      h.div.class("flex flex-wrap items-center justify-center gap-2").children(
        Badge(h, { variant: "outline" }).children(BadgeDot(h, { class: "bg-success" }), "Online"),
        Badge(h, { variant: "outline" }).children(BadgeDot(h, { class: "bg-warning" }), "Away"),
        Badge(h, { variant: "outline" }).children(BadgeDot(h, { class: "bg-muted-foreground" }), "Offline")
      )
    )
})
