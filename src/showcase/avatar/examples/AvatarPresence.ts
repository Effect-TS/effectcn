import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Avatar } from "#ui/avatar"

const people = [
  { name: "Ada Moreau", initials: "AM", src: "/avatars/ada.svg", status: "online" },
  { name: "Mira Santos", initials: "MS", src: "/avatars/mira.svg", status: "away" },
  { name: "Noor Haddad", initials: "NH", src: undefined, status: "offline" }
] as const

export const AvatarPresence = Html.component({
  name: "AvatarPresence",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-6").children(
      people.map((person) =>
        Avatar(h, {
          key: person.name,
          props: { src: person.src, size: "lg" },
          view: (avatar) =>
            avatar.root(h.span).children(
              avatar.image(h.img.attr("alt", person.name)),
              avatar.fallback(h.span)?.children(person.initials),
              avatar.status(h.span, person.status)
            )
        })
      )
    )
})
