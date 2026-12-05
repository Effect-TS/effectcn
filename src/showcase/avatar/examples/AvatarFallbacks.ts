import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Avatar } from "#ui/avatar"

export const AvatarFallbacks = Html.component({
  name: "AvatarFallbacks",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-3").children(
      Avatar(h, {
        key: "initials",
        view: (avatar) => avatar.root(h.span).children(avatar.fallback(h.span)?.children("MN"))
      }),
      Avatar(h, {
        key: "brand",
        props: { variant: "brand" },
        view: (avatar) =>
          avatar.root(h.span).children(avatar.fallback(h.span)?.children("KT"))
      }),
      Avatar(h, {
        key: "icon",
        view: (avatar) =>
          avatar.root(h.span).children(
            avatar.fallback(h.span)?.attrs({ role: "img", "aria-label": "Unknown user" }).children(
              h.el("svg").attrs({
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "aria-hidden": "true"
              }).children(
                h.el("circle").attrs({ cx: "12", cy: "8", r: "4" }),
                h.el("path").attr("d", "M4 21c0-4 3.6-7 8-7s8 3 8 7")
              )
            )
          )
      }),
      // The fallback waits 600ms, so a fast picture doesn't flash the initials.
      Avatar(h, {
        key: "delayed",
        props: { src: "/avatars/grace.svg", fallbackDelay: 600 },
        view: (avatar) =>
          avatar.root(h.span).children(
            avatar.image(h.img.attr("alt", "Grace Okafor")),
            avatar.fallback(h.span)?.children("GO")
          )
      })
    )
})
