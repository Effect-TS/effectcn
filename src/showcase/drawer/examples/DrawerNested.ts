import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Drawer } from "#ui/drawer"

const DrawerNestedMessage = UiSchema.TaggedEnum({
  RequestedOpenCart: {},
  RequestedCloseCart: {},
  RequestedOpenPayment: {},
  RequestedClosePayment: {},
  ClickedPay: {}
})

export const DrawerNested = Html.component({
  name: "DrawerNested",
  model: Schema.Struct({ cart: Schema.Boolean, payment: Schema.Boolean, paid: Schema.Boolean }),
  message: DrawerNestedMessage
}).make({
  init: () => ({ cart: false, payment: false, paid: false }),
  update: {
    RequestedOpenCart: ($) => $.evolve({ cart: true, paid: false }),
    RequestedCloseCart: ($) => $.evolve({ cart: false, payment: false }),
    RequestedOpenPayment: ($) => $.evolve({ payment: true }),
    RequestedClosePayment: ($) => $.evolve({ payment: false }),
    ClickedPay: ($) => $.evolve({ cart: false, payment: false, paid: true })
  },
  view: (h, model) =>
    Drawer(h, {
      key: "cart",
      props: { open: model.cart },
      onEmit: {
        RequestedOpen: () => DrawerNestedMessage.RequestedOpenCart(),
        RequestedClose: () => DrawerNestedMessage.RequestedCloseCart(),
        Settled: () => undefined,
        Snapped: () => undefined
      },
      view: (outerDrawer) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          outerDrawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("View cart"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(model.paid ? "Paid. Thanks!" : "2 items in the cart"),
          outerDrawer.portal(h.div)?.children(
            outerDrawer.backdrop(h.div),
            outerDrawer.viewport(h.div).children(
              outerDrawer.popup(h.div).children(
                outerDrawer.handle(h.div),
                outerDrawer.column(h.div).children(
                  outerDrawer.header(h.div).children(
                    outerDrawer.title(h.h2).children("Your cart"),
                    outerDrawer.description(h.p).children(
                      "Mechanical keyboard, wrist rest · 1 490 kr"
                    )
                  ),
                  outerDrawer.footer(h.div).children(
                    // Drawn inside the cart's popup, so it is nested: the cart steps back
                    // by --nested-drawers and stops swiping while this one is open.
                    Drawer(h, {
                      key: "payment",
                      props: { open: model.payment },
                      onEmit: {
                        RequestedOpen: () => DrawerNestedMessage.RequestedOpenPayment(),
                        RequestedClose: () => DrawerNestedMessage.RequestedClosePayment(),
                        Settled: () => undefined,
                        Snapped: () => undefined
                      },
                      view: (innerDrawer) =>
                        h.div(
                          innerDrawer.trigger(h.button.class(buttonVariants())).children("Check out"),
                          innerDrawer.portal(h.div)?.children(
                            innerDrawer.viewport(h.div).children(
                              innerDrawer.popup(h.div).children(
                                innerDrawer.handle(h.div),
                                innerDrawer.column(h.div).children(
                                  innerDrawer.header(h.div).children(
                                    innerDrawer.title(h.h2).children("Pay 1 490 kr"),
                                    innerDrawer.description(h.p).children(
                                      "Visa ending in 4242. Swipe down to go back to the cart."
                                    )
                                  ),
                                  innerDrawer.footer(h.div).children(
                                    innerDrawer.close(h.button.class(buttonVariants({ variant: "outline" })))
                                      .children("Back"),
                                    h.button.class(buttonVariants())
                                      .on("click", DrawerNestedMessage.ClickedPay())
                                      .children("Pay now")
                                  )
                                )
                              )
                            )
                          )
                        )
                    }),
                    outerDrawer.close(h.button.class(buttonVariants({ variant: "outline" }))).children(
                      "Keep shopping"
                    )
                  )
                )
              )
            )
          )
        )
    })
})
