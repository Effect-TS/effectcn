import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Skeleton } from "#ui/skeleton"

export const SkeletonCard = Html.component({
  name: "SkeletonCard",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div
      .class("flex w-full max-w-xs flex-col gap-4 rounded-lg border bg-card p-4")
      .attrs({ role: "status", "aria-label": "Loading article", "aria-busy": "true" })
      .children(
        Skeleton(h, { class: "aspect-video w-full" }),
        h.div.class("flex flex-col gap-2").children(
          Skeleton(h, { shape: "text", class: "h-4 w-3/4" }),
          Skeleton(h, { shape: "text" }),
          Skeleton(h, { shape: "text", class: "w-5/6" })
        ),
        h.div.class("flex items-center gap-2").children(
          Skeleton(h, { shape: "circle", class: "size-6" }),
          Skeleton(h, { shape: "text", class: "w-24" })
        )
      )
})
