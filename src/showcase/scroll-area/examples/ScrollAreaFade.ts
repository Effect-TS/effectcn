import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ScrollArea } from "#ui/scroll-area"

const paragraphs = [
  "The viewport carries four CSS variables: how far the content overflows at the start and at the end of each axis, in px.",
  "A mask that fades over min(40px, that distance) is invisible at an edge with nothing beyond it, and grows in as the content scrolls under it.",
  "The kit writes the variables straight to the element's inline style, so scrolling doesn't render the view again.",
  "The same state is also in data attributes, data-overflow-y-start and data-overflow-y-end, for styles that only need on and off.",
  "Scroll to either end and the fade at that edge is gone."
]

export const ScrollAreaFade = Html.component({
  name: "ScrollAreaFade",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      props: { fade: "y" },
      view: (scrollArea) =>
        scrollArea.root(h.div.class("h-56 w-80")).children(
          scrollArea.viewport(h.div).children(
            scrollArea.content(h.div.class("flex flex-col gap-3 p-4")).children(
              paragraphs.map((text) => h.p.class("m-0 text-[13px] leading-relaxed").children(text))
            )
          ),
          scrollArea.scrollbar({ element: h.div, thumb: h.div })
        )
    })
})
