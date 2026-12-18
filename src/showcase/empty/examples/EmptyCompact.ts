import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "#ui/empty"

export const EmptyCompact = Html.component({
  name: "EmptyCompact",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.aside.class("w-64 rounded-lg border bg-popover shadow-sm").attr("aria-label", "Notifications").children(
      h.p.class("border-b px-3 py-2 text-[13px] font-medium").children("Notifications"),
      Empty(h, { size: "sm" }).children(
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
              .children(h.el("path").attr("d", "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"))
          ),
          EmptyTitle(h).children("No notifications"),
          EmptyDescription(h).children("We'll let you know when something needs you.")
        )
      )
    )
})
