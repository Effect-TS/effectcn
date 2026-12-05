import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DrawerSnapPoint } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Drawer } from "#ui/drawer"

const DrawerSnapPointsMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
  SnappedDrawer: { snapPoint: DrawerSnapPoint }
})

const snapPoints: ReadonlyArray<DrawerSnapPoint> = ["180px", 0.5, 1]

const stops = [
  "Oslo S", "Nationaltheatret", "Skøyen", "Lysaker", "Sandvika", "Asker", "Drammen", "Hokksund", "Kongsberg",
  "Nordagutu", "Bø", "Lunde", "Drangedal", "Neslandsvatn", "Gjerstad", "Vegårshei", "Nelaug", "Vennesla",
  "Kristiansand"
]

export const DrawerSnapPoints = Html.component({
  name: "DrawerSnapPoints",
  model: Schema.Struct({ open: Schema.Boolean, snapPoint: DrawerSnapPoint }),
  message: DrawerSnapPointsMessage
}).make({
  init: () => ({ open: false, snapPoint: "180px" }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true, snapPoint: "180px" }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false }),
    SnappedDrawer: ($, { snapPoint }) => $.evolve({ snapPoint })
  },
  view: (h, model) =>
    Drawer(h, {
      props: { open: model.open, snapPoints, snapPoint: model.snapPoint, size: "full" },
      onEmit: {
        RequestedOpen: () => DrawerSnapPointsMessage.RequestedOpenDrawer(),
        RequestedClose: () => DrawerSnapPointsMessage.RequestedCloseDrawer(),
        Settled: () => undefined,
        Snapped: ({ snapPoint }) => DrawerSnapPointsMessage.SnappedDrawer({ snapPoint })
      },
      view: (drawer) =>
        h.div(
          drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Show the route"),
          drawer.portal(h.div)?.children(
            // The backdrop fades in only as the drawer leaves its lower snap points.
            drawer.backdrop(h.div),
            drawer.viewport(h.div).children(
              drawer.popup(h.div).children(
                // The handle is a button: a press moves the drawer to its next snap point.
                drawer.snapTrigger(h.button).attr("aria-label", "Resize the route"),
                drawer.snapStatus(h.div).children(
                  model.snapPoint === 1 ? "Full height" : model.snapPoint === 0.5 ? "Half height" : "Collapsed"
                ),
                drawer.column(h.div).children(
                  drawer.header(h.div).children(
                    drawer.title(h.h2).children("Oslo to Kristiansand"),
                    drawer.description(h.p).children(
                      `${stops.length} stops · 4 h 31 min. Drag the sheet up for the stops.`
                    )
                  ),
                  // Inside `content`, a mouse drag selects text instead of swiping, and a touch scrolls.
                  drawer.content(h.div).children(
                    h.ol.class("m-0 flex list-decimal flex-col gap-2 pl-5 text-[13px] marker:text-muted-foreground").children(
                      ...stops.map((stop) => h.li(stop))
                    )
                  )
                )
              )
            )
          )
        )
    })
})
