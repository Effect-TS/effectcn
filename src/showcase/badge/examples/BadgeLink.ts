import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { badgeVariants } from "#ui/badge"

const topics = ["design", "accessibility", "performance", "typescript"] as const

export const BadgeLink = Html.component({
  name: "BadgeLink",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex max-w-sm flex-col gap-2 text-[13px]").children(
      h.p.class("text-muted-foreground").children("Browse posts by topic"),
      h.nav.attr("aria-label", "Topics").class("flex flex-wrap gap-1.5").children(
        ...topics.map((topic) =>
          h.a.class(badgeVariants({ variant: "outline", size: "lg" })).attr("href", `#${topic}`).children(`#${topic}`)
        )
      )
    )
})
