import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Skeleton } from "#ui/skeleton"

const rows = ["w-32", "w-24", "w-40", "w-28"] as const

export const SkeletonList = Html.component({
  name: "SkeletonList",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.ul
      .class("flex w-full max-w-xs flex-col gap-4")
      .attrs({ "aria-label": "Loading people", "aria-busy": "true" })
      .children(
        ...rows.map((width) =>
          h.li.class("flex items-center gap-3").children(
            Skeleton(h, { shape: "circle", class: "size-9" }),
            h.div.class("flex flex-1 flex-col gap-1.5").children(
              Skeleton(h, { shape: "text", class: width }),
              Skeleton(h, { shape: "text", class: "h-2.5 w-20" })
            )
          )
        )
      )
})
