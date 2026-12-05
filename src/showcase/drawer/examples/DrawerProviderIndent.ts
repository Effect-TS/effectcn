import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Drawer, DrawerProvider } from "#ui/drawer"

const DrawerProviderIndentMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {}
})

export const DrawerProviderIndent = Html.component({
  name: "DrawerProviderIndent",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: DrawerProviderIndentMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    DrawerProvider(h, {
      props: {},
      view: (drawerProvider) =>
        Drawer(h, {
          // In place and non-modal, the drawer slides in from the edge of the frame,
          // which stands in for a phone's screen. In an app, the provider goes around
          // the whole page and the drawer stays in the top layer.
          props: { open: model.open, topLayer: false, modal: false },
          onEmit: {
            RequestedOpen: () => DrawerProviderIndentMessage.RequestedOpenDrawer(),
            RequestedClose: () => DrawerProviderIndentMessage.RequestedCloseDrawer(),
            Settled: () => undefined,
            Snapped: () => undefined
          },
          view: (drawer) =>
            h.div.class("relative h-80 w-64 overflow-hidden rounded-xl border bg-background shadow-sm").children(
              drawerProvider.indentBackground(h.div),
              // The indent scales back while a drawer is open, and follows a swipe.
              drawerProvider.indent(h.div.class("flex flex-col items-start gap-2 border-b p-5")).children(
                h.strong.class("text-[16px]").children("Inbox"),
                h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children("3 unread conversations"),
                drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Compose")
              ),
              drawer.portal(h.div)?.children(
                drawer.backdrop(h.div),
                drawer.viewport(h.div).children(
                  drawer.popup(h.div).children(
                    drawer.handle(h.div),
                    drawer.column(h.div).children(
                      drawer.header(h.div).children(
                        drawer.title(h.h2).children("New message"),
                        drawer.description(h.p).children(
                          "The page behind steps back, as under a native sheet."
                        )
                      ),
                      drawer.footer(h.div).children(
                        drawer.close(h.button.class(buttonVariants())).children("Send")
                      )
                    )
                  )
                )
              )
            )
        })
    })
})
