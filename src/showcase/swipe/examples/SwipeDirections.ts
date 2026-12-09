import { Command, Mount, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Swipe } from "effect/ui/kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { swipeTrackVariants, swipeVariants } from "#ui/swipe"

const directions = ["up", "down", "left", "right"] as const

const Tile = Schema.Struct({
  direction: Swipe.Direction,
  status: Schema.Literals(["shown", "leaving", "gone"]),
  swiping: Schema.Boolean
})

const SwipeDirectionsMessage = UiSchema.TaggedEnum({
  SwipedTile: { direction: Swipe.Direction, event: Swipe.Event },
  ClickedDismissTile: { direction: Swipe.Direction },
  FinishedTileExit: { direction: Swipe.Direction },
  ClickedBringBack: { direction: Swipe.Direction }
})

const WaitForTileExit = Command.make("WaitForTileExit", { args: { direction: Swipe.Direction } }, ({ direction }) =>
  Effect.sleep("220 millis").pipe(Effect.as(SwipeDirectionsMessage.FinishedTileExit({ direction }))))

const arrows = {
  up: "M12 19V5M5 12l7-7 7 7",
  down: "M12 5v14M19 12l-7 7-7-7",
  left: "M19 12H5M12 19l-7-7 7-7",
  right: "M5 12h14M12 5l7 7-7 7"
} as const

export const SwipeDirections = Html.component({
  name: "SwipeDirections",
  model: Schema.Struct({ tiles: Schema.Array(Tile) }),
  message: SwipeDirectionsMessage
}).make({
  init: () => ({ tiles: directions.map((direction) => ({ direction, status: "shown" as const, swiping: false })) }),
  update: {
    SwipedTile: ($, { direction, event }) => {
      const next = $.evolve({
        tiles: (tiles) =>
          tiles.map((tile) =>
            tile.direction !== direction ? tile : {
              ...tile,
              swiping: event._tag === "Started",
              status: event._tag === "Dismissed" ? "leaving" as const : tile.status
            }
          )
      })
      return event._tag === "Dismissed" ? next.run(WaitForTileExit.make({ direction })) : next
    },
    ClickedDismissTile: ($, { direction }) =>
      $.evolve({
        tiles: (tiles) => tiles.map((tile) => tile.direction === direction ? { ...tile, status: "leaving" as const } : tile)
      }).run(WaitForTileExit.make({ direction })),
    FinishedTileExit: ($, { direction }) =>
      $.evolve({
        tiles: (tiles) =>
          tiles.map((tile) => tile.direction === direction && tile.status === "leaving" ? { ...tile, status: "gone" as const } : tile)
      }),
    ClickedBringBack: ($, { direction }) =>
      $.evolve({
        tiles: (tiles) =>
          tiles.map((tile) => tile.direction === direction ? { ...tile, status: "shown" as const, swiping: false } : tile)
      })
  },
  view: (h, model) =>
    h.div.class("grid w-full max-w-sm grid-cols-2 gap-3").children(
      model.tiles.map((tile) =>
        h.div.key(tile.direction).class(swipeTrackVariants({ class: "h-28 rounded-lg" })).children(
          tile.status === "gone"
            ? h.div.class("flex h-full items-center justify-center").children(
              Button(h, { variant: "outline", size: "sm", onPress: SwipeDirectionsMessage.ClickedBringBack({ direction: tile.direction }) })
                .children("Bring back")
            )
            : h.div
              .class(swipeVariants({ variant: "card", class: "flex h-full flex-col items-center justify-center gap-1" }))
              .attr("data-swiping", tile.swiping ? "" : undefined)
              .attr("data-swipe-direction", tile.status === "leaving" ? tile.direction : undefined)
              .onMount(
                Swipe.TrackSwipe({ directions: tile.status === "shown" ? [tile.direction] : [] }).pipe(
                  Mount.map((event) => SwipeDirectionsMessage.SwipedTile({ direction: tile.direction, event }))
                )
              )
              .children(
                h.el("svg")
                  .attrs({ class: "size-5 text-muted-foreground", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
                  .children(h.el("path").attr("d", arrows[tile.direction])),
                h.span.class("font-medium").children(`Swipe ${tile.direction}`),
                Button(h, {
                  variant: "ghost",
                  size: "sm",
                  onPress: SwipeDirectionsMessage.ClickedDismissTile({ direction: tile.direction })
                }).attr("aria-label", `Dismiss ${tile.direction}`).children("Dismiss")
              )
        )
      )
    )
})
