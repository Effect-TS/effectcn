import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Alert, AlertDescription, AlertTitle } from "#ui/alert"

export const AlertBasic = Html.component({
  name: "AlertBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Alert(h, { class: "max-w-md" }).children(
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", "M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z")),
      AlertTitle(h).children("Scheduled maintenance"),
      AlertDescription(h).children(
        "The dashboard will be read-only on Sunday from 02:00 to 03:00 UTC while we upgrade the database."
      )
    )
})
