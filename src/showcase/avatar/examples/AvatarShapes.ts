import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Avatar } from "#ui/avatar"

const shapes = ["circle", "rounded", "square"] as const

export const AvatarShapes = Html.component({
  name: "AvatarShapes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-wrap items-start justify-center gap-8").children(
      shapes.map((shape) =>
        h.div.class("flex flex-col items-center gap-3").children(
          h.div.class("flex items-center gap-2.5").children(
            Avatar(h, {
              key: `image-${shape}`,
              props: { src: "/avatars/linus.svg", shape, size: "lg" },
              view: (avatar) =>
                avatar.root(h.span).children(
                  avatar.image(h.img.attr("alt", "Linus Vik")),
                  avatar.fallback(h.span)?.children("LV")
                )
            }),
            Avatar(h, {
              key: `initials-${shape}`,
              props: { shape, size: "lg" },
              view: (avatar) =>
                avatar.root(h.span).children(avatar.fallback(h.span)?.children("LV"))
            })
          ),
          h.p.class("m-0 text-xs text-muted-foreground").children(shape)
        )
      )
    )
})
