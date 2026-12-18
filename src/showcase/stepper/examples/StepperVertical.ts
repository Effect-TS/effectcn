import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperHeader,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperText,
  StepperTitle,
  stepperStatus
} from "#ui/stepper"

const steps = [
  { title: "Connect a repository", description: "Pick the code to deploy.", body: "Choose a repository and the branch that deploys to production." },
  { title: "Configure the build", description: "Commands and output folder.", body: "We detected the build command and the output folder for you." },
  { title: "Add environment variables", description: "Secrets stay encrypted.", body: "Paste keys from your local env file, one per line." },
  { title: "Deploy", description: "Ship the first version.", body: "The first deploy takes a minute or two." }
]

const StepperVerticalMessage = UiSchema.TaggedEnum({ PressedContinue: {}, PressedBack: {} })

export const StepperVertical = Html.component({
  name: "StepperVertical",
  model: Schema.Struct({ step: Schema.Number }),
  message: StepperVerticalMessage
}).make({
  init: () => ({ step: 1 }),
  update: {
    PressedContinue: ($) => $.evolve({ step: Math.min(steps.length, $.model.step + 1) }),
    PressedBack: ($) => $.evolve({ step: Math.max(0, $.model.step - 1) })
  },
  view: (h, model) =>
    Stepper(h, { orientation: "vertical", class: "w-full max-w-sm" }).attr("aria-label", "New project").children(
      steps.map(({ body, description, title }, index) =>
        StepperItem(h, { status: stepperStatus(index, model.step) }).children(
          StepperHeader(h).attr("aria-current", index === model.step ? "step" : undefined).children(
            StepperIndicator(h, { step: index + 1 }),
            StepperText(h).children(StepperTitle(h).children(title), StepperDescription(h).children(description))
          ),
          StepperSeparator(h),
          index === model.step &&
            StepperContent(h).children(
              h.p.class("mb-3").children(body),
              h.div.class("flex gap-2").children(
                Button(h, { size: "sm", onPress: StepperVerticalMessage.PressedContinue() }).children(
                  index === steps.length - 1 ? "Deploy" : "Continue"
                ),
                index > 0 &&
                  Button(h, { size: "sm", variant: "ghost", onPress: StepperVerticalMessage.PressedBack() }).children("Back")
              )
            )
        )
      )
    )
})
