import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "#ui/alert"
import { Button } from "#ui/button"

const AlertWithActionsMessage = UiSchema.TaggedEnum({
  PressedUpgrade: {},
  PressedRemindLater: {},
  PressedReset: {}
})

export const AlertWithActions = Html.component({
  name: "AlertWithActions",
  model: Schema.Struct({ choice: Schema.Literals(["none", "upgraded", "later"]) }),
  message: AlertWithActionsMessage
}).make({
  init: () => ({ choice: "none" as const }),
  update: {
    PressedUpgrade: ($) => $.evolve({ choice: () => "upgraded" as const }),
    PressedRemindLater: ($) => $.evolve({ choice: () => "later" as const }),
    PressedReset: ($) => $.evolve({ choice: () => "none" as const })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col items-center gap-3").children(
      model.choice === "none"
        ? Alert(h, { variant: "warning" }).children(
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
            .children(h.el("path").attr("d", "M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z")),
          AlertTitle(h).children("Your trial ends in 3 days"),
          AlertDescription(h).children("Upgrade to keep your projects, history and team seats."),
          AlertActions(h).children(
            Button(h, { size: "sm", onPress: AlertWithActionsMessage.PressedUpgrade() }).children("Upgrade"),
            Button(h, { size: "sm", variant: "outline", onPress: AlertWithActionsMessage.PressedRemindLater() })
              .children("Remind me later")
          )
        )
        : Alert(h, { variant: model.choice === "upgraded" ? "success" : "default" }).attr("role", "status").children(
          AlertTitle(h).children(model.choice === "upgraded" ? "You're on the Pro plan" : "We'll remind you tomorrow"),
          AlertActions(h).children(
            Button(h, { size: "sm", variant: "outline", onPress: AlertWithActionsMessage.PressedReset() })
              .children("Start over")
          )
        )
    )
})
