import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { RadioGroup } from "effect/ui/kit"
import { Schema } from "effect"
import { RatingRoot, RatingStar, ratingItems, type RatingSize } from "#ui/rating"

const RatingSizesMessage = UiSchema.TaggedEnum({ PickedRating: { value: Schema.String } })

const items = ratingItems()
const sizes: ReadonlyArray<RatingSize> = ["sm", "default", "lg"]

export const RatingSizes = Html.component({
  name: "RatingSizes",
  model: Schema.Struct({ rating: Schema.NullOr(Schema.Number) }),
  message: RatingSizesMessage
}).make({
  init: () => ({ rating: 4 }),
  update: {
    PickedRating: ($, { value }) => $.evolve({ rating: Number(value) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3").children(
      sizes.map((size) =>
        RadioGroup(h, {
          key: size,
          props: { value: model.rating === null ? null : String(model.rating), items },
          onEmit: { Picked: ({ value }) => RatingSizesMessage.PickedRating({ value }) },
          view: (radioGroup) =>
            RatingRoot(h, radioGroup, { size }).attr("aria-label", `Rating, ${size} size`).children(
              items.map(({ value }) => RatingStar(h, radioGroup, { value, rating: model.rating }))
            )
        })
      )
    )
})
