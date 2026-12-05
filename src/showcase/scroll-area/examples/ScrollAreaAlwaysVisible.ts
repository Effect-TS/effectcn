import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ScrollArea } from "#ui/scroll-area"

const lines = Array.from({ length: 24 }, (_, index) => `${String(index + 1).padStart(2, "0")}  log line ${index + 1}`)

export const ScrollAreaAlwaysVisible = Html.component({
  name: "ScrollAreaAlwaysVisible",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      // The end edge counts as reached 24px early.
      props: { overflowEdgeThreshold: { yEnd: 24 }, scrollbars: "always" },
      view: (scrollArea) =>
        h.div.class("flex flex-col items-center gap-4").children(
          scrollArea.root(h.div.class("h-52 w-64 bg-muted")).children(
            scrollArea.viewport(h.div).children(
              scrollArea.content(h.div.class("p-3 pr-5 font-mono text-xs leading-6 whitespace-pre")).children(
                lines.map((line) => h.div.children(line))
              )
            ),
            scrollArea.scrollbar({ element: h.div, thumb: h.div, keepMounted: true })
          ),
          h.p.class("m-0 text-xs text-muted-foreground").children(
            !scrollArea.hasOverflowY
              ? "Everything fits"
              : scrollArea.overflowYEnd
              ? "More below"
              : "You reached the end"
          )
        )
    })
})
