import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Skeleton } from "#ui/skeleton"

const columns = ["Invoice", "Customer", "Status", "Amount"] as const
const widths = [
  ["w-14", "w-24", "h-4 w-12 rounded-full", "w-14"],
  ["w-14", "w-20", "h-4 w-14 rounded-full", "w-12"],
  ["w-14", "w-28", "h-4 w-12 rounded-full", "w-16"],
  ["w-14", "w-16", "h-4 w-10 rounded-full", "w-12"]
] as const

export const SkeletonTable = Html.component({
  name: "SkeletonTable",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("w-full max-w-md overflow-hidden rounded-lg border").children(
      h.table.class("w-full text-left text-[13px]").attr("aria-busy", "true").children(
        h.thead.class("bg-muted/50 text-xs text-muted-foreground").children(
          h.tr.children(...columns.map((column) => h.th.class("px-3 py-2 font-medium").children(column)))
        ),
        h.tbody.class("divide-y divide-border").children(
          ...widths.map((row) =>
            h.tr.children(
              ...row.map((width) => h.td.class("px-3 py-3").children(Skeleton(h, { shape: "text", class: width })))
            )
          )
        )
      )
    )
})
