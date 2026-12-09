import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import {
  Stepper,
  StepperHeader,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperText,
  StepperTitle,
  stepperStatus
} from "#ui/stepper"

const steps = ["Account", "Profile", "Team", "Done"]

const StepperBasicMessage = UiSchema.TaggedEnum({ PressedBack: {}, PressedNext: {}, PressedRestart: {} })

export const StepperBasic = Html.component({
  name: "StepperBasic",
  model: Schema.Struct({ step: Schema.Number }),
  message: StepperBasicMessage
}).make({
  init: () => ({ step: 1 }),
  update: {
    PressedBack: ($) => $.evolve({ step: Math.max(0, $.model.step - 1) }),
    PressedNext: ($) => $.evolve({ step: Math.min(steps.length, $.model.step + 1) }),
    PressedRestart: ($) => $.evolve({ step: 0 })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-lg flex-col gap-6").children(
      Stepper(h).attr("aria-label", "Setup").children(
        steps.map((title, index) =>
          StepperItem(h, { status: stepperStatus(index, model.step) }).children(
            StepperHeader(h).attr("aria-current", index === model.step ? "step" : undefined).children(
              StepperIndicator(h, { step: index + 1 }),
              StepperText(h).children(StepperTitle(h).children(title))
            ),
            StepperSeparator(h)
          )
        )
      ),
      h.div.class("flex items-center justify-between").children(
        h.p.class("text-[13px] text-muted-foreground").attr("aria-live", "polite").children(
          model.step < steps.length ? `Step ${model.step + 1} of ${steps.length}` : "All steps complete"
        ),
        h.div.class("flex gap-2").children(
          Button(h, {
            variant: "outline",
            props: { disabled: model.step === 0 },
            onPress: StepperBasicMessage.PressedBack()
          }).children("Back"),
          model.step < steps.length
            ? Button(h, { onPress: StepperBasicMessage.PressedNext() }).children(
              model.step === steps.length - 1 ? "Finish" : "Next"
            )
            : Button(h, { variant: "secondary", onPress: StepperBasicMessage.PressedRestart() }).children("Start over")
        )
      )
    )
})
