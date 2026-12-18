import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "#ui/empty"

export const EmptyInbox = Html.component({
  name: "EmptyInbox",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Empty(h).children(
      EmptyHeader(h).children(
        EmptyMedia(h).children(
          h.el("svg")
            .attrs({
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
            .children(
              h.el("path").attr("d", "M22 12h-6l-2 3h-4l-2-3H2"),
              h.el("path").attr(
                "d",
                "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
              )
            )
        ),
        EmptyTitle(h).children("You're all caught up"),
        EmptyDescription(h).children("New messages show up here. Enjoy the quiet.")
      )
    )
})
