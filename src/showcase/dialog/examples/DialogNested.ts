import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Dialog } from "#ui/dialog"

const DialogNestedMessage = UiSchema.TaggedEnum({
  RequestedOpenSettings: {},
  RequestedCloseSettings: {},
  RequestedOpenConfirm: {},
  RequestedCloseConfirm: {},
  ClickedReset: {}
})

export const DialogNested = Html.component({
  name: "DialogNested",
  model: Schema.Struct({ settings: Schema.Boolean, confirm: Schema.Boolean, resets: Schema.Number }),
  message: DialogNestedMessage
}).make({
  init: () => ({ settings: false, confirm: false, resets: 0 }),
  update: {
    RequestedOpenSettings: ($) => $.evolve({ settings: true }),
    RequestedCloseSettings: ($) => $.evolve({ settings: false, confirm: false }),
    RequestedOpenConfirm: ($) => $.evolve({ confirm: true }),
    RequestedCloseConfirm: ($) => $.evolve({ confirm: false }),
    ClickedReset: ($) => $.evolve({ confirm: false, resets: (resets) => resets + 1 })
  },
  view: (h, model) =>
    Dialog(h, {
      key: "settings",
      props: { open: model.settings },
      onEmit: {
        RequestedOpen: () => DialogNestedMessage.RequestedOpenSettings(),
        RequestedClose: () => DialogNestedMessage.RequestedCloseSettings(),
        Settled: () => undefined
      },
      view: (outerDialog) =>
        h.div(
          outerDialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Workspace settings"),
          outerDialog.portal(h.div)?.children(
            outerDialog.backdrop(h.div),
            outerDialog.viewport(h.div).children(
              outerDialog.popup(h.div).children(
                outerDialog.header(h.div).children(
                  outerDialog.title(h.h2).children("Workspace settings"),
                  outerDialog.description(h.p).children(
                    `Settings were reset ${model.resets} ${model.resets === 1 ? "time" : "times"}.`
                  )
                ),
                outerDialog.footer(h.div.class("justify-between")).children(
                  // Drawn inside the outer popup, so it is nested: it gets no backdrop
                  // of its own, and only it hears Escape while it is open.
                  Dialog(h, {
                    key: "confirm",
                    props: { open: model.confirm },
                    onEmit: {
                      RequestedOpen: () => DialogNestedMessage.RequestedOpenConfirm(),
                      RequestedClose: () => DialogNestedMessage.RequestedCloseConfirm(),
                      Settled: () => undefined
                    },
                    view: (innerDialog) =>
                      h.div(
                        innerDialog.trigger(h.button.class(buttonVariants({ variant: "ghost" }))).children(
                          "Reset to defaults"
                        ),
                        innerDialog.portal(h.div)?.children(
                          innerDialog.viewport(h.div).children(
                            innerDialog.popup(h.div).children(
                              innerDialog.header(h.div).children(
                                innerDialog.title(h.h2).children("Reset every setting?"),
                                innerDialog.description(h.p).children(
                                  "Members keep their access. Everything else goes back to its default."
                                )
                              ),
                              innerDialog.footer(h.div).children(
                                innerDialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children(
                                  "Cancel"
                                ),
                                h.button.class(buttonVariants()).on("click", DialogNestedMessage.ClickedReset()).children("Reset")
                              )
                            )
                          )
                        )
                      )
                  }),
                  outerDialog.close(h.button.class(buttonVariants())).children("Done")
                )
              )
            )
          )
        )
    })
})
