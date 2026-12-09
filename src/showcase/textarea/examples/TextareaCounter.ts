import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Field } from "effect/ui/kit"
import { Schema } from "effect"
import { FieldDescription, FieldLabel, FieldRoot } from "#ui/field"
import { Textarea } from "#ui/textarea"

const limit = 160

const TextareaCounterMessage = UiSchema.TaggedEnum({ UpdatedBio: { value: Schema.String } })

export const TextareaCounter = Html.component({
  name: "TextareaCounter",
  model: Schema.Struct({ bio: Schema.String }),
  message: TextareaCounterMessage
}).make({
  init: () => ({ bio: "Designer and weekend potter. Building calm tools for busy teams." }),
  update: {
    UpdatedBio: ($, { value }) => $.evolve({ bio: () => value })
  },
  view: (h, model) => {
    const left = limit - model.bio.length
    return h.div.class("w-full max-w-sm").children(
      Field(h, {
        props: { described: true, invalid: left < 0, filled: model.bio !== "" },
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children("Bio"),
            field.control(Textarea(h))
              .attrs({ name: "bio", placeholder: "Tell people a little about yourself" })
              .value(model.bio)
              .on("input", ({ value }) => TextareaCounterMessage.UpdatedBio({ value })),
            h.div.class("flex items-start justify-between gap-3").children(
              FieldDescription(h, field).children("Shown on your public profile."),
              h.span
                .class(left < 0 ? "shrink-0 text-xs text-destructive tabular-nums" : "shrink-0 text-xs text-muted-foreground tabular-nums")
                .attr("aria-live", "polite")
                .children(left < 0 ? `${-left} over the limit` : `${left} left`)
            )
          )
      })
    )
  }
})
