import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "#ui/alert"
import { Button } from "#ui/button"

const AlertDestructiveFormMessage = UiSchema.TaggedEnum({ PressedRetry: {} })

export const AlertDestructiveForm = Html.component({
  name: "AlertDestructiveForm",
  model: Schema.Struct({ attempts: Schema.Number }),
  message: AlertDestructiveFormMessage
}).make({
  init: () => ({ attempts: 1 }),
  update: {
    PressedRetry: ($) => $.evolve({ attempts: (attempts) => attempts + 1 })
  },
  view: (h, model) =>
    Alert(h, { variant: "destructive", class: "max-w-md" }).attr("role", "alert").children(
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
        .children(h.el("path").attr("d", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 8v4M12 16h.01")),
      AlertTitle(h).children("We couldn't save your changes"),
      AlertDescription(h).children(
        h.p.children("The server didn't answer in time. Your edits are kept in this tab."),
        h.p.class("tabular-nums").children(`Attempts: ${model.attempts}`)
      ),
      AlertActions(h).children(
        Button(h, { size: "sm", variant: "outline", onPress: AlertDestructiveFormMessage.PressedRetry() })
          .children("Try again")
      )
    )
})
