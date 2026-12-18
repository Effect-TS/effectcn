import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Input, InputGroup } from "#ui/input"

const InputCharacterCounterMessage = UiSchema.TaggedEnum({ UpdatedHeadline: { value: Schema.String } })

const limit = 60

export const InputCharacterCounter = Html.component({
  name: "InputCharacterCounter",
  model: Schema.Struct({ headline: Schema.String }),
  message: InputCharacterCounterMessage
}).make({
  init: () => ({ headline: "Designer who writes the code too" }),
  update: {
    UpdatedHeadline: ($, { value }) => $.evolve({ headline: value })
  },
  view: (h, model) => {
    const left = limit - model.headline.length
    return h.div.class("flex w-full max-w-90 flex-col gap-1.5").children(
      h.label.class("text-[13px] font-medium").attr("for", "input-headline").children("Headline"),
      InputGroup(h).children(
        Input(h, {
          props: { value: model.headline },
          onUpdate: ({ value }) => InputCharacterCounterMessage.UpdatedHeadline({ value })
        })
          .attrs({ id: "input-headline", maxlength: String(limit), "aria-describedby": "input-headline-count" }),
        h.span
          .attr("id", "input-headline-count")
          .attr("data-level", left === 0 ? "full" : left <= 10 ? "near" : undefined)
          .class(
            "mr-2.5 shrink-0 text-xs text-muted-foreground tabular-nums transition-colors duration-150 " +
              "data-[level=near]:text-warning data-[level=full]:text-destructive"
          )
          .children(`${model.headline.length}/${limit}`)
      ),
      h.p.class("m-0 text-xs text-muted-foreground").children(
        left === 0 ? "That's the limit." : `${left} characters left. Shown under your name on every post.`
      )
    )
  }
})
