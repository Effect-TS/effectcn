import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Avatar } from "#ui/avatar"

export const AvatarBasic = Html.component({
  name: "AvatarBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-3").children(
      Avatar(h, {
        key: "loaded",
        props: { src: "/avatars/ada.svg" },
        view: (avatar) =>
          avatar.root(h.span).children(
            avatar.image(h.img.attr("alt", "Ada Moreau")),
            avatar.fallback(h.span)?.children("AM")
          )
      }),
      // The picture can't load, so the fallback stays.
      Avatar(h, {
        key: "broken",
        props: { src: "/avatars/missing.svg" },
        view: (avatar) =>
          avatar.root(h.span).children(
            avatar.image(h.img.attr("alt", "Mira Santos")),
            avatar.fallback(h.span)?.children("MS")
          )
      }),
      Avatar(h, {
        key: "none",
        view: (avatar) => avatar.root(h.span).children(avatar.fallback(h.span)?.children("NH"))
      })
    )
})
