import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Badge, BadgeRemove } from "#ui/badge"
import { Button } from "#ui/button"

const allTags = ["Design", "Frontend", "Research", "Urgent"] as const

const BadgeRemovableMessage = UiSchema.TaggedEnum({
  RemovedTag: { tag: Schema.String },
  PressedRestoreTags: {}
})

export const BadgeRemovable = Html.component({
  name: "BadgeRemovable",
  model: Schema.Struct({ tags: Schema.Array(Schema.String) }),
  message: BadgeRemovableMessage
}).make({
  init: () => ({ tags: [...allTags] }),
  update: {
    RemovedTag: ($, { tag }) => $.evolve({ tags: (tags) => tags.filter((each) => each !== tag) }),
    PressedRestoreTags: ($) => $.evolve({ tags: () => [...allTags] })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3").children(
      h.ul.attr("aria-label", "Tags").class("flex min-h-6 flex-wrap items-center justify-center gap-1.5").children(
        ...(model.tags.length === 0
          ? [h.li.class("text-xs text-muted-foreground").children("No tags")]
          : model.tags.map((tag) =>
            h.li.key(tag).children(
              Badge(h, { variant: "secondary", size: "lg" }).children(
                tag,
                BadgeRemove(h, { label: `Remove ${tag}` }).on("click", BadgeRemovableMessage.RemovedTag({ tag }))
              )
            )
          ))
      ),
      Button(h, {
        variant: "outline",
        size: "sm",
        props: { disabled: model.tags.length === allTags.length },
        onPress: BadgeRemovableMessage.PressedRestoreTags()
      }).children("Restore tags")
    )
})
