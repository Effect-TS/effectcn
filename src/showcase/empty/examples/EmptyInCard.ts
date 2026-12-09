import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "#ui/empty"

const EmptyInCardMessage = UiSchema.TaggedEnum({ PressedInvite: {} })

export const EmptyInCard = Html.component({
  name: "EmptyInCard",
  model: Schema.Struct({ invited: Schema.Boolean }),
  message: EmptyInCardMessage
}).make({
  init: () => ({ invited: false }),
  update: {
    PressedInvite: ($) => $.evolve({ invited: () => true })
  },
  view: (h, model) =>
    h.section.class("flex w-full max-w-md flex-col gap-4 rounded-lg border bg-card p-4").attr("aria-label", "Team members").children(
      h.div.class("flex flex-col gap-0.5").children(
        h.h3.class("text-sm font-semibold").children("Team members"),
        h.p.class("text-[13px] text-muted-foreground").children("People who can edit this workspace.")
      ),
      Empty(h, { variant: "outline", size: "sm" }).children(
        EmptyHeader(h).children(
          EmptyMedia(h, { variant: "icon" }).children(
            h.el("svg")
              .attrs({
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              })
              .children(
                h.el("path").attr("d", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6")
              )
          ),
          EmptyTitle(h).children("No team members yet"),
          EmptyDescription(h).children(
            model.invited ? "Invitation sent. They'll show up here when they join." : "Invite people to work on this with you."
          )
        ),
        EmptyContent(h).children(
          Button(h, {
            size: "sm",
            props: { disabled: model.invited },
            onPress: EmptyInCardMessage.PressedInvite()
          }).children(model.invited ? "Invited" : "Invite people")
        )
      )
    )
})
