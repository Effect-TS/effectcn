import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Progress } from "#ui/progress"

const ProgressStepsMessage = UiSchema.TaggedEnum({ PressedBack: {}, PressedNext: {} })

const steps = ["Account", "Workspace", "Team", "Billing", "Review"]

export const ProgressSteps = Html.component({
  name: "ProgressSteps",
  model: Schema.Struct({ step: Schema.Number }),
  message: ProgressStepsMessage
}).make({
  init: () => ({ step: 2 }),
  update: {
    PressedBack: ($) => $.evolve({ step: (step) => Math.max(1, step - 1) }),
    PressedNext: ($) => $.evolve({ step: (step) => Math.min(steps.length, step + 1) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-5 rounded-lg border bg-card p-5 shadow-sm").children(
      // min, max and valueText turn the percentage into "Step 2 of 5".
      Progress(h, {
        props: {
          value: model.step,
          min: 0,
          max: steps.length,
          valueText: `Step ${model.step} of ${steps.length}`
        },
        view: (progress) =>
          progress.root(h.div).children(
            progress.label(h.span).children(steps[model.step - 1]),
            progress.value(h.span),
            progress.track(h.div).children(
              progress.indicator(h.div)
            )
          )
      }),
      h.div.class("flex items-center justify-between").children(
        Button(h, {
          variant: "outline",
          size: "sm",
          props: { disabled: model.step === 1 },
          onPress: ProgressStepsMessage.PressedBack()
        }).children("Back"),
        Button(h, {
          size: "sm",
          props: { disabled: model.step === steps.length },
          onPress: ProgressStepsMessage.PressedNext()
        }).children(model.step === steps.length ? "Done" : "Next")
      )
    )
})
