import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Avatar } from "effect/ui/kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"
import { Badge } from "#ui/badge"
import { Button } from "#ui/button"

const BadgeCountsMessage = UiSchema.TaggedEnum({
  PressedInbox: {},
  ReceivedMessage: {}
})

export const BadgeCounts = Html.component({
  name: "BadgeCounts",
  model: Schema.Struct({ unread: Schema.Number }),
  message: BadgeCountsMessage
}).make({
  init: () => ({ unread: 3 }),
  update: {
    PressedInbox: ($) => $.evolve({ unread: () => 0 }),
    ReceivedMessage: ($) => $.evolve({ unread: (unread) => unread + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-5").children(
      h.div.class("flex items-center gap-6").children(
        Button(h, { variant: "outline", onPress: BadgeCountsMessage.PressedInbox() })
          .attr("aria-label", model.unread === 0 ? "Inbox" : `Inbox, ${model.unread} unread`)
          .children(
            "Inbox",
            model.unread === 0
              ? null
              : Badge(h, { variant: "brand", size: "sm", class: "min-w-4.5 px-1" })
                .attr("aria-hidden", "true")
                .children(model.unread > 99 ? "99+" : String(model.unread))
          ),
        h.span.class("relative inline-flex").children(
          Avatar(h, {
            props: { src: "/avatars/noor.svg" },
            view: (avatar) =>
              AvatarRoot(h, avatar).children(
                AvatarImage(h, avatar, { alt: "Noor Haddad" }),
                AvatarFallback(h, avatar)?.children("NH")
              )
          }),
          model.unread === 0
            ? null
            : Badge(h, {
              variant: "destructive",
              size: "sm",
              class: "absolute -top-1 -right-1.5 min-w-4.5 bg-destructive px-1 text-destructive-foreground ring-2 ring-background"
            })
              .attr("aria-label", `${model.unread} unread`)
              .children(String(model.unread))
        )
      ),
      Button(h, { variant: "ghost", size: "sm", onPress: BadgeCountsMessage.ReceivedMessage() }).children(
        "Receive a message"
      )
    )
})
