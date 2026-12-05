import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Dialog } from "#ui/dialog"

const DialogBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {}
})

export const DialogBasic = Html.component({
  name: "DialogBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: DialogBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true }),
    RequestedCloseDialog: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Dialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DialogBasicMessage.RequestedOpenDialog(),
        RequestedClose: () => DialogBasicMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) =>
        h.div(
          dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Share project"),
          dialog.portal(h.div)?.children(
            dialog.backdrop(h.div),
            dialog.viewport(h.div).children(
              dialog.popup(h.div).children(
                dialog.header(h.div).children(
                  dialog.title(h.h2).children("Share this project"),
                  dialog.description(h.p).children(
                    "Anyone with the link can view the project. Only members can edit it."
                  )
                ),
                dialog.footer(h.div).children(
                  dialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Cancel"),
                  dialog.close(h.button.class(buttonVariants())).children("Copy link")
                ),
                dialog.closeIcon(h.button)
              )
            )
          )
        )
    })
})
