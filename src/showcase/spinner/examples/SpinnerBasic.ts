import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Spinner } from "#ui/spinner"

export const SpinnerBasic = Html.component({
  name: "SpinnerBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-6").children(
      Spinner(h, { label: "Loading" }),
      Spinner(h, { variant: "brand", label: "Loading" }),
      Spinner(h, { variant: "muted", label: "Loading" })
    )
})
