import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperText,
  StepperTitle,
  StepperTrigger
} from "#ui/stepper"

const steps = [
  { title: "Details", description: "Name and dates" },
  { title: "Guests", description: "Who is coming" },
  { title: "Venue", description: "Where it happens" },
  { title: "Invite", description: "Send it out" }
]

const StepperClickableMessage = UiSchema.TaggedEnum({ PressedStep: { index: Schema.Number } })

export const StepperClickable = Html.component({
  name: "StepperClickable",
  model: Schema.Struct({ step: Schema.Number, reached: Schema.Number }),
  message: StepperClickableMessage
}).make({
  init: () => ({ step: 1, reached: 2 }),
  update: {
    PressedStep: ($, { index }) => $.evolve({ step: index, reached: Math.max($.model.reached, index) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xl flex-col gap-4").children(
      Stepper(h).attr("aria-label", "Event").children(
        steps.map(({ description, title }, index) =>
          StepperItem(h, {
            status: index === model.step ? "current" : index <= model.reached ? "complete" : "upcoming"
          }).children(
            StepperTrigger(h, { current: index === model.step })
              .attr("disabled", index > model.reached + 1 ? "" : undefined)
              .on("click", StepperClickableMessage.PressedStep({ index }))
              .children(
                StepperIndicator(h, { step: index + 1 }),
                StepperText(h).children(StepperTitle(h).children(title), StepperDescription(h).children(description))
              ),
            StepperSeparator(h)
          )
        )
      ),
      h.p.class("text-[13px] text-muted-foreground").children(
        `Editing ${steps[model.step]?.title ?? ""}. Jump to any step you've reached, or the one after it.`
      )
    )
})
