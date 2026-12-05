import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { VirtualList } from "#ui/virtual-list"

const VirtualListBasicMessage = UiSchema.TaggedEnum({
  ScrolledList: { first: Schema.Number, last: Schema.Number }
})

const count = 10_000

export const VirtualListBasic = Html.component({
  name: "VirtualListBasic",
  model: Schema.Struct({ first: Schema.Number, last: Schema.Number }),
  message: VirtualListBasicMessage
}).make({
  init: () => ({ first: 0, last: 0 }),
  update: {
    ScrolledList: ($, { first, last }) => $.evolve({ first, last })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      VirtualList(h, {
        props: { count, itemSize: 36, measure: false, initialCount: 12 },
        onEmit: { Scrolled: ({ first, last }) => VirtualListBasicMessage.ScrolledList({ first, last }) },
        view: (virtualList) =>
          virtualList.viewport(h.div).children(
            virtualList.list(h.div).children(
              virtualList.items.map((index) =>
                virtualList.item({ element: h.div.key(String(index)), index }).children(
                  h.span.class("w-12 font-mono text-xs text-muted-foreground tabular-nums").children(String(index + 1)),
                  `Row ${(index + 1).toLocaleString("en-US")}`
                )
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `Showing rows ${model.first + 1} to ${model.last + 1} of ${count.toLocaleString("en-US")}`
      )
    )
})
