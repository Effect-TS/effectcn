import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { Spinner } from "#ui/spinner"

const SpinnerInButtonMessage = UiSchema.TaggedEnum({
  PressedPublish: {},
  CompletedPublish: {}
})

const Publish = Command.make("Publish", { args: {} }, () =>
  Effect.sleep("1500 millis").pipe(Effect.as(SpinnerInButtonMessage.CompletedPublish())))

export const SpinnerInButton = Html.component({
  name: "SpinnerInButton",
  model: Schema.Struct({ publishing: Schema.Boolean, published: Schema.Boolean }),
  message: SpinnerInButtonMessage
}).make({
  init: () => ({ publishing: false, published: false }),
  update: {
    PressedPublish: ($) =>
      $.model.publishing ? $.model : $.evolve({ publishing: true, published: false }).run(Publish.make({})),
    CompletedPublish: ($) => $.evolve({ publishing: false, published: true })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Button(h, {
        props: { disabled: model.publishing, focusableWhenDisabled: true },
        onPress: SpinnerInButtonMessage.PressedPublish()
      })
        .attr("aria-busy", model.publishing ? "true" : undefined)
        .children(
          model.publishing ? Spinner(h, { size: "sm", decorative: true }) : null,
          model.publishing ? "Publishing" : "Publish"
        ),
      h.p.class("text-xs text-muted-foreground").attr("aria-live", "polite").children(
        model.publishing ? "Publishing your post" : model.published ? "Published" : "Not published yet"
      )
    )
})
