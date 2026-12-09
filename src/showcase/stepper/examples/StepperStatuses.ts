import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Stepper,
  StepperDescription,
  StepperHeader,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperText,
  StepperTitle,
  type StepperStatus
} from "#ui/stepper"

const stages: ReadonlyArray<{ title: string; description: string; status: StepperStatus }> = [
  { title: "Install", description: "12s", status: "complete" },
  { title: "Build", description: "48s", status: "complete" },
  { title: "Test", description: "3 failing", status: "error" },
  { title: "Deploy", description: "Skipped", status: "upcoming" }
]

export const StepperStatuses = Html.component({
  name: "StepperStatuses",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Stepper(h, { class: "max-w-xl" }).attr("aria-label", "Pipeline").children(
      stages.map(({ description, status, title }, index) =>
        StepperItem(h, { status }).children(
          StepperHeader(h).children(
            StepperIndicator(h, { step: index + 1 }),
            StepperText(h).children(
              StepperTitle(h).children(title),
              StepperDescription(h).children(description)
            )
          ),
          StepperSeparator(h)
        )
      )
    )
})
