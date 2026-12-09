import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { RadioGroup } from "effect/ui/kit"
import { Schema } from "effect"
import { RatingLabel, RatingRoot, RatingStar, ratingItems } from "#ui/rating"

const RatingBasicMessage = UiSchema.TaggedEnum({ PickedRating: { value: Schema.String } })

const items = ratingItems()

export const RatingBasic = Html.component({
  name: "RatingBasic",
  model: Schema.Struct({ rating: Schema.NullOr(Schema.Number) }),
  message: RatingBasicMessage
}).make({
  init: () => ({ rating: 3 }),
  update: {
    PickedRating: ($, { value }) => $.evolve({ rating: Number(value) })
  },
  view: (h, model) =>
    h.div.class("flex items-center").children(
      RadioGroup(h, {
        props: { value: model.rating === null ? null : String(model.rating), items },
        onEmit: { Picked: ({ value }) => RatingBasicMessage.PickedRating({ value }) },
        view: (radioGroup) =>
          RatingRoot(h, radioGroup).attr("aria-label", "Rating").children(
            items.map(({ value }) => RatingStar(h, radioGroup, { value, rating: model.rating }))
          )
      }),
      RatingLabel(h).children(model.rating === null ? "Not rated" : `${model.rating} / 5`)
    )
})
