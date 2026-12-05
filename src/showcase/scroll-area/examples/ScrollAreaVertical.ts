import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ScrollArea } from "#ui/scroll-area"
import { Separator } from "#ui/separator"

const versions = Array.from({ length: 30 }, (_, index) => `v0.${30 - index}.0`)

export const ScrollAreaVertical = Html.component({
  name: "ScrollAreaVertical",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      view: (scrollArea) =>
        scrollArea.root(h.div.class("h-72 w-56")).children(
          scrollArea.viewport(h.div).children(
            scrollArea.content(h.div.class("p-4")).children(
              h.h4.class("m-0 mb-3 text-sm font-medium").children("Releases"),
              versions.flatMap((version, index) => [
                index > 0 ? Separator(h, { class: "my-2" }) : undefined,
                h.div.class("font-mono text-[13px]").children(version)
              ])
            )
          ),
          scrollArea.scrollbar({ element: h.div, thumb: h.div })
        )
    })
})
