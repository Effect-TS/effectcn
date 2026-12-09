import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { RadioGroup } from "effect/ui/kit"
import { Schema } from "effect"
import { RatingLabel, RatingRoot, RatingStar, ratingItems } from "#ui/rating"

const RatingWithLabelMessage = UiSchema.TaggedEnum({ PickedRating: { value: Schema.String } })

const words = ["Terrible", "Poor", "Okay", "Good", "Excellent"]
const items = ratingItems().map(({ value }, index) => ({ value, label: words[index] ?? value }))

export const RatingWithLabel = Html.component({
  name: "RatingWithLabel",
  model: Schema.Struct({ rating: Schema.NullOr(Schema.Number) }),
  message: RatingWithLabelMessage
}).make({
  init: () => ({ rating: null }),
  update: {
    PickedRating: ($, { value }) => $.evolve({ rating: Number(value) })
  },
  view: (h, model) =>
    h.div.class("grid gap-1.5").children(
      h.span.class("text-[13px] font-medium").attr("id", "rating-with-label-legend").children("How was your stay?"),
      h.div.class("flex items-center").children(
        RadioGroup(h, {
          props: { value: model.rating === null ? null : String(model.rating), items },
          onEmit: { Picked: ({ value }) => RatingWithLabelMessage.PickedRating({ value }) },
          view: (radioGroup) =>
            RatingRoot(h, radioGroup, { size: "lg" }).attr("aria-labelledby", "rating-with-label-legend").children(
              items.map(({ label, value }) => RatingStar(h, radioGroup, { value, rating: model.rating, label }))
            )
        }),
        RatingLabel(h, { class: "min-w-16" }).attr("aria-live", "polite").children(
          model.rating === null ? "Pick a rating" : words[model.rating - 1] ?? ""
        )
      ),
      h.span.class("text-xs text-muted-foreground").children("Based on 2,431 guest reviews, the average is 4.6.")
    )
})
