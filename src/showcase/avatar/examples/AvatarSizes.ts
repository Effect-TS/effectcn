import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Avatar } from "#ui/avatar"

const sizes = ["xs", "sm", "md", "lg", "xl"] as const

export const AvatarSizes = Html.component({
  name: "AvatarSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex items-center gap-3").children(
        sizes.map((size) =>
          Avatar(h, {
            key: `image-${size}`,
            props: { src: "/avatars/ada.svg", size },
            view: (avatar) =>
              avatar.root(h.span).children(
                avatar.image(h.img.attr("alt", "Ada Moreau")),
                avatar.fallback(h.span)?.children("AM")
              )
          })
        )
      ),
      h.div.class("flex items-center gap-3").children(
        sizes.map((size) =>
          Avatar(h, {
            key: `initials-${size}`,
            props: { size },
            view: (avatar) => avatar.root(h.span).children(avatar.fallback(h.span)?.children("AM"))
          })
        )
      )
    )
})
