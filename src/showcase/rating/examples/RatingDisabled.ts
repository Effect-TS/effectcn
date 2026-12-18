import { Html } from "effect/ui/html"
import { RadioGroup } from "effect/ui/kit"
import { Schema } from "effect"
import { RatingLabel, RatingRoot, RatingStar, ratingItems } from "#ui/rating"

const items = ratingItems()

export const RatingDisabled = Html.component({
  name: "RatingDisabled",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("grid gap-3").children(
      h.div.class("flex items-center").children(
        RadioGroup(h, {
          key: "disabled",
          props: { value: "2", items, disabled: true },
          onEmit: { Picked: () => undefined },
          view: (radioGroup) =>
            RatingRoot(h, radioGroup).attr("aria-label", "Rating, disabled").children(
              items.map(({ value }) => RatingStar(h, radioGroup, { value, rating: 2 }))
            )
        }),
        RatingLabel(h).children("Disabled")
      ),
      h.div.class("flex items-center").children(
        RadioGroup(h, {
          key: "read-only",
          props: { value: "4", items, readOnly: true },
          onEmit: { Picked: () => undefined },
          view: (radioGroup) =>
            RatingRoot(h, radioGroup).attr("aria-label", "Your rating").children(
              items.map(({ value }) => RatingStar(h, radioGroup, { value, rating: 4 }))
            )
        }),
        RatingLabel(h).children("Read-only, still focusable")
      )
    )
})
