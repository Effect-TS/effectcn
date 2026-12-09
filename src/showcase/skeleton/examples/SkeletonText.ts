import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Skeleton } from "#ui/skeleton"

export const SkeletonText = Html.component({
  name: "SkeletonText",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-2.5").attr("aria-busy", "true").children(
      Skeleton(h, { shape: "text", class: "mb-1 h-5 w-1/2" }),
      Skeleton(h, { shape: "text" }),
      Skeleton(h, { shape: "text" }),
      Skeleton(h, { shape: "text", class: "w-11/12" }),
      Skeleton(h, { shape: "text", class: "w-2/3" })
    )
})
