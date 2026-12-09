import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { RatingDisplay, RatingLabel } from "#ui/rating"

const products = [
  { name: "Linen throw", rating: 4.7, reviews: 1284 },
  { name: "Oak side table", rating: 4.2, reviews: 312 },
  { name: "Wool rug", rating: 3.5, reviews: 87 },
  { name: "Glass carafe", rating: 2.3, reviews: 19 }
]

export const RatingReadOnly = Html.component({
  name: "RatingReadOnly",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.ul.class("grid w-full max-w-sm divide-y divide-border rounded-lg border text-[13px]").children(
      products.map(({ name, rating, reviews }) =>
        h.li.class("flex items-center justify-between gap-4 px-3 py-2.5").children(
          h.span.class("font-medium").children(name),
          h.span.class("flex items-center").children(
            RatingDisplay(h, { value: rating, size: "sm" }),
            RatingLabel(h).children(`${rating.toFixed(1)} (${reviews.toLocaleString("en-US")})`)
          )
        )
      )
    )
})
