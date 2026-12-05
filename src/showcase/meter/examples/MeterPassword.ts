import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Meter } from "#ui/meter"

const MeterPasswordMessage = UiSchema.TaggedEnum({ UpdatedPassword: { value: Schema.String } })

const checks = [/.{8,}/, /[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/]
const names = ["Too short", "Weak", "Fair", "Good", "Strong", "Very strong"]

const scoreOf = (password: string) => checks.filter((check) => check.test(password)).length

export const MeterPassword = Html.component({
  name: "MeterPassword",
  model: Schema.Struct({ password: Schema.String }),
  message: MeterPasswordMessage
}).make({
  init: () => ({ password: "effect" }),
  update: {
    UpdatedPassword: ($, { value }) => $.evolve({ password: value })
  },
  view: (h, model) => {
    const score = scoreOf(model.password)
    return h.div.class("flex w-full max-w-xs flex-col gap-2.5").children(
      h.label.class("text-[13px] font-medium").attr("for", "meter-password").children("New password"),
      h.input
        .class("h-9 w-full rounded-md border border-input bg-background px-3 text-[13px] shadow-sm")
        .attrs({ id: "meter-password", type: "text", autocomplete: "off" })
        .value(model.password)
        .on("input", ({ value }) => MeterPasswordMessage.UpdatedPassword({ value })),
      Meter(h, {
        props: {
          value: score,
          max: checks.length,
          valueText: names[score]!,
          size: "sm",
          level: score <= 2 ? "high" : score <= 3 ? "medium" : "low"
        },
        view: (meter) =>
          meter.root(h.div).children(
            meter.label(h.span).children("Strength"),
            meter.value(h.span),
            meter.track(h.div).children(
              meter.indicator(h.div)
            )
          )
      })
    )
  }
})
