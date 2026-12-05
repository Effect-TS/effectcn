import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ScrollArea } from "#ui/scroll-area"

const works = [
  { title: "Composition VIII", artist: "Wassily Kandinsky", fill: "bg-brand-wash" },
  { title: "The Great Wave", artist: "Katsushika Hokusai", fill: "bg-brand-soft" },
  { title: "Broadway Boogie Woogie", artist: "Piet Mondrian", fill: "bg-secondary" },
  { title: "The Starry Night", artist: "Vincent van Gogh", fill: "bg-brand-wash" },
  { title: "Water Lilies", artist: "Claude Monet", fill: "bg-brand-soft" },
  { title: "The Kiss", artist: "Gustav Klimt", fill: "bg-secondary" }
]

export const ScrollAreaHorizontal = Html.component({
  name: "ScrollAreaHorizontal",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      view: (scrollArea) =>
        scrollArea.root(h.div.class("w-full max-w-md")).children(
          scrollArea.viewport(h.div).children(
            scrollArea.content(h.div.class("flex w-max gap-4 p-4")).children(
              works.map((work) =>
                h.figure.class("m-0 w-36 shrink-0").children(
                  h.div.class(`h-44 rounded-md border ${work.fill}`),
                  h.figcaption.class("pt-2").children(
                    h.span.class("block truncate text-[13px] font-medium").children(work.title),
                    h.span.class("block truncate text-xs text-muted-foreground").children(work.artist)
                  )
                )
              )
            )
          ),
          scrollArea.scrollbar({ element: h.div, thumb: h.div, orientation: "horizontal" })
        )
    })
})
