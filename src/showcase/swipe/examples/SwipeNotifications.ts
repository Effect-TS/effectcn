import { Command, Mount, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Swipe } from "effect/ui/kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { swipeCollapseVariants, swipeVariants } from "#ui/swipe"

const notifications = [
  { id: "mira", name: "Mira Okafor", text: "Left a comment on Q3 roadmap.", time: "2m" },
  { id: "theo", name: "Theo Lindqvist", text: "Shared Launch checklist with you.", time: "14m" },
  { id: "noor", name: "Noor Haddad", text: "Accepted your invite to Design review.", time: "1h" }
]

const Item = Schema.Struct({
  id: Schema.String,
  swiping: Schema.Boolean,
  leaving: Schema.NullOr(Swipe.Direction)
})

const fresh = () => notifications.map(({ id }) => ({ id, swiping: false, leaving: null }))

const SwipeNotificationsMessage = UiSchema.TaggedEnum({
  SwipedNotification: { id: Schema.String, event: Swipe.Event },
  ClickedDismissNotification: { id: Schema.String },
  FinishedNotificationExit: { id: Schema.String },
  ClickedShowAgain: {}
})

const WaitForNotificationExit = Command.make("WaitForNotificationExit", { args: { id: Schema.String } }, ({ id }) =>
  Effect.sleep("340 millis").pipe(Effect.as(SwipeNotificationsMessage.FinishedNotificationExit({ id }))))

export const SwipeNotifications = Html.component({
  name: "SwipeNotifications",
  model: Schema.Struct({ items: Schema.Array(Item) }),
  message: SwipeNotificationsMessage
}).make({
  init: () => ({ items: fresh() }),
  update: {
    SwipedNotification: ($, { event, id }) => {
      const next = $.evolve({
        items: (items) =>
          items.map((item) =>
            item.id !== id ? item : {
              ...item,
              swiping: event._tag === "Started",
              leaving: event._tag === "Dismissed" ? event.direction : item.leaving
            }
          )
      })
      return event._tag === "Dismissed" ? next.run(WaitForNotificationExit.make({ id })) : next
    },
    ClickedDismissNotification: ($, { id }) =>
      $.evolve({ items: (items) => items.map((item) => item.id === id ? { ...item, leaving: "right" as const } : item) })
        .run(WaitForNotificationExit.make({ id })),
    FinishedNotificationExit: ($, { id }) =>
      $.evolve({ items: (items) => items.filter((item) => item.id !== id || item.leaving === null) }),
    ClickedShowAgain: ($) => $.evolve({ items: fresh })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col overflow-hidden p-1").children(
      model.items.length === 0
        ? h.div.class("flex flex-col items-center gap-3 py-6 text-[13px] text-muted-foreground").children(
          "You're all caught up.",
          Button(h, { variant: "outline", size: "sm", onPress: SwipeNotificationsMessage.ClickedShowAgain() })
            .children("Show again")
        )
        : model.items.map((item) => {
          const notification = notifications.find(({ id }) => id === item.id)!
          return h.div.key(item.id).class(swipeCollapseVariants({ class: "pb-2 last:pb-0" })).children(
            h.div.children(
              h.div
                .class(swipeVariants({ variant: "card", class: "flex items-start gap-3" }))
                .attr("data-swiping", item.swiping ? "" : undefined)
                .attr("data-swipe-direction", item.leaving ?? undefined)
                .onMount(
                  Swipe.TrackSwipe({ directions: item.leaving === null ? ["left", "right"] : [] }).pipe(
                    Mount.map((event) => SwipeNotificationsMessage.SwipedNotification({ id: item.id, event }))
                  )
                )
                .children(
                  h.img
                    .class("size-8 shrink-0 rounded-full bg-muted")
                    .attrs({ src: `/avatars/${item.id}.svg`, alt: "", draggable: "false" }),
                  h.div.class("flex min-w-0 flex-1 flex-col gap-0.5").children(
                    h.div.class("flex items-baseline justify-between gap-2").children(
                      h.span.class("font-medium").children(notification.name),
                      h.span.class("text-xs text-muted-foreground").children(notification.time)
                    ),
                    h.p.class("m-0 text-muted-foreground").children(notification.text)
                  ),
                  Button(h, {
                    variant: "ghost",
                    size: "icon-sm",
                    onPress: SwipeNotificationsMessage.ClickedDismissNotification({ id: item.id })
                  })
                    .attr("aria-label", `Dismiss ${notification.name}'s notification`)
                    .children(
                      h.el("svg")
                        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
                        .children(h.el("path").attr("d", "M18 6 6 18M6 6l12 12"))
                    )
                )
            )
          )
        })
    )
})
