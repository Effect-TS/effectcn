import { Command, Mount, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Swipe } from "effect/ui/kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { swipeTrackVariants, swipeVariants } from "#ui/swipe"

const SwipeEventLogMessage = UiSchema.TaggedEnum({
  SwipedCard: { event: Swipe.Event },
  FinishedCardExit: {},
  ClickedReset: {}
})

const WaitForCardExit = Command.make("WaitForCardExit", { args: {} }, () =>
  Effect.sleep("220 millis").pipe(Effect.as(SwipeEventLogMessage.FinishedCardExit())))

const describe = (event: Swipe.Event): string => event._tag === "Dismissed" ? `Dismissed ${event.direction}` : event._tag

export const SwipeEventLog = Html.component({
  name: "SwipeEventLog",
  model: Schema.Struct({
    status: Schema.Literals(["shown", "leaving", "gone"]),
    swiping: Schema.Boolean,
    log: Schema.Array(Schema.String)
  }),
  message: SwipeEventLogMessage
}).make({
  init: () => ({ status: "shown" as const, swiping: false, log: [] }),
  update: {
    SwipedCard: ($, { event }) => {
      const next = $.evolve({
        swiping: event._tag === "Started",
        status: (status) => event._tag === "Dismissed" ? "leaving" : status,
        log: (log) => [describe(event), ...log].slice(0, 5)
      })
      return event._tag === "Dismissed" ? next.run(WaitForCardExit.make({})) : next
    },
    FinishedCardExit: ($) => $.model.status === "leaving" ? $.evolve({ status: "gone" }) : $.model,
    ClickedReset: ($) => $.evolve({ status: "shown", swiping: false, log: [] })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      h.div.class(swipeTrackVariants({ class: "h-20 rounded-lg" })).children(
        model.status === "gone"
          ? h.div.class("flex h-full items-center justify-center text-[13px] text-muted-foreground").children("Gone.")
          : h.div
            .class(swipeVariants({ variant: "card", class: "flex h-full flex-col justify-center gap-0.5" }))
            .attr("data-swiping", model.swiping ? "" : undefined)
            .onMount(
              Swipe.TrackSwipe({ directions: model.status === "shown" ? ["left", "right"] : [], distance: 120 }).pipe(
                Mount.map((event) => SwipeEventLogMessage.SwipedCard({ event }))
              )
            )
            .children(
              h.span.class("font-medium").children("Drag me past 120px, or flick"),
              h.span.class("text-muted-foreground").children("A short, slow drag springs back.")
            )
      ),
      h.div.class("flex items-start justify-between gap-3").children(
        h.ol.class("m-0 flex min-h-24 list-none flex-col gap-1 p-0 font-mono text-xs text-muted-foreground")
          .attr("aria-label", "Swipe events")
          .attr("aria-live", "polite")
          .children(
            model.log.length === 0
              ? h.li.children("No events yet")
              : model.log.map((entry, index) =>
                h.li.key(`${model.log.length - index}`).class(index === 0 ? "text-foreground" : "").children(entry)
              )
          ),
        Button(h, { variant: "outline", size: "sm", onPress: SwipeEventLogMessage.ClickedReset() }).children("Reset")
      )
    )
})
