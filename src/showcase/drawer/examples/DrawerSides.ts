import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DrawerSwipeDirection } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Drawer } from "#ui/drawer"

const DrawerSidesMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: { direction: DrawerSwipeDirection },
  RequestedCloseDrawer: {}
})

const sides = [
  { direction: "up", label: "Top" },
  { direction: "right", label: "Right" },
  { direction: "down", label: "Bottom" },
  { direction: "left", label: "Left" }
] as const

export const DrawerSides = Html.component({
  name: "DrawerSides",
  model: Schema.Struct({ open: Schema.NullOr(DrawerSwipeDirection) }),
  message: DrawerSidesMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenDrawer: ($, { direction }) => $.evolve({ open: direction }),
    RequestedCloseDrawer: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      // swipeDirection is the edge the drawer sits on and the way a swipe dismisses it.
      ...sides.map(({ direction, label }) =>
        Drawer(h, {
          key: direction,
          props: { open: model.open === direction, swipeDirection: direction },
          onEmit: {
            RequestedOpen: () => DrawerSidesMessage.RequestedOpenDrawer({ direction }),
            RequestedClose: () => DrawerSidesMessage.RequestedCloseDrawer(),
            Settled: () => undefined,
            Snapped: () => undefined
          },
          view: (drawer) =>
            h.div(
              drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(label),
              drawer.portal(h.div)?.children(
                drawer.backdrop(h.div),
                drawer.viewport(h.div).children(
                  drawer.popup(h.div).children(
                    drawer.column(h.div).children(
                      drawer.header(h.div).children(
                        drawer.title(h.h2).children(`${label} drawer`),
                        drawer.description(h.p).children(
                          `Swipe ${direction} to dismiss it, or press Escape.`
                        )
                      ),
                      drawer.footer(h.div).children(
                        drawer.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Close")
                      )
                    )
                  )
                )
              )
            )
        })
      )
    )
})
