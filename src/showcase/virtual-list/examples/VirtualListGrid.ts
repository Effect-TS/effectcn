import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { VirtualList } from "#ui/virtual-list"

const swatches = Array.from({ length: 3000 }, (_, index) => ({
  id: `swatch-${index}`,
  hue: (index * 137) % 360
}))

export const VirtualListGrid = Html.component({
  name: "VirtualListGrid",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    // The list is a CSS grid. The kit reads the lanes from the rendered
    // boxes, so it takes no column count.
    VirtualList(h, {
      props: { count: swatches.length, itemSize: 96, initialCount: 24 },
      view: (virtualList) =>
        virtualList.viewport(h.div.class("w-full max-w-lg px-2.5")).children(
          virtualList.list(h.div.class("my-2.5 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2.5")).children(
            virtualList.items.map((index) => {
              const swatch = swatches[index]!
              return virtualList.item({
                element: h.div.key(swatch.id).class("flex-col items-stretch gap-1.5 rounded-md border p-1.5"),
                index
              }).children(
                h.div.class("h-14 rounded-sm").style({ background: `oklch(0.75 0.12 ${swatch.hue})` }),
                h.span.class("font-mono text-xs text-muted-foreground").children(`#${index + 1} · ${swatch.hue}°`)
              )
            })
          )
        )
    })
})
