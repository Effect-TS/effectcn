import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Progress } from "#ui/progress"

const ProgressIndeterminateMessage = UiSchema.TaggedEnum({ PressedConnect: {}, PressedReset: {} })

export const ProgressIndeterminate = Html.component({
  name: "ProgressIndeterminate",
  model: Schema.Struct({ value: Schema.NullOr(Schema.Number) }),
  message: ProgressIndeterminateMessage
}).make({
  init: () => ({ value: null }),
  update: {
    PressedConnect: ($) => $.evolve({ value: 100 }),
    PressedReset: ($) => $.evolve({ value: null })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      // A null value is unknown progress: the kit sets data-indeterminate and no width.
      Progress(h, {
        props: { value: model.value },
        view: (progress) =>
          progress.root(h.div).children(
            progress.label(h.span).children(
              progress.status === "indeterminate" ? "Connecting to the server" : "Connected"
            ),
            progress.track(h.div).children(
              progress.indicator(h.div)
            )
          )
      }),
      h.div.class("flex items-center gap-2").children(
        model.value === null
          ? Button(h, { variant: "outline", size: "sm", onPress: ProgressIndeterminateMessage.PressedConnect() })
            .children("Finish connecting")
          : Button(h, { variant: "outline", size: "sm", onPress: ProgressIndeterminateMessage.PressedReset() })
            .children("Start over")
      )
    )
})
