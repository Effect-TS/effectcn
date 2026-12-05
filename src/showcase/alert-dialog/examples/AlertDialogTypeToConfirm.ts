import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button, buttonVariants } from "#ui/button"
import { AlertDialog } from "#ui/alert-dialog"

const AlertDialogTypeToConfirmMessage = UiSchema.TaggedEnum({
  RequestedOpenAlertDialog: {},
  RequestedCloseAlertDialog: {},
  UpdatedConfirmation: { value: Schema.String },
  SubmittedConfirmation: {}
})

const workspace = "acme-production"

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const AlertDialogTypeToConfirm = Html.component({
  name: "AlertDialogTypeToConfirm",
  model: Schema.Struct({ open: Schema.Boolean, typed: Schema.String, transferred: Schema.Boolean }),
  message: AlertDialogTypeToConfirmMessage
}).make({
  init: () => ({ open: false, typed: "", transferred: false }),
  update: {
    RequestedOpenAlertDialog: ($) => $.evolve({ open: true, typed: "" }),
    RequestedCloseAlertDialog: ($) => $.evolve({ open: false }),
    UpdatedConfirmation: ($, { value }) => $.evolve({ typed: value }),
    SubmittedConfirmation: ($) =>
      $.model.typed === workspace ? $.evolve({ open: false, transferred: true }) : $.model
  },
  view: (h, model) =>
    AlertDialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => AlertDialogTypeToConfirmMessage.RequestedOpenAlertDialog(),
        RequestedClose: () => AlertDialogTypeToConfirmMessage.RequestedCloseAlertDialog(),
        Settled: () => undefined
      },
      view: (alertDialog) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          alertDialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(
            "Transfer ownership"
          ),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(model.transferred ? "Ownership transferred" : `You own ${workspace}`),
          alertDialog.portal(h.div)?.children(
            alertDialog.backdrop(h.div),
            alertDialog.viewport(h.div).children(
              alertDialog.popup(h.div).children(
                h.form.class("flex flex-col gap-4")
                  .on("submit", AlertDialogTypeToConfirmMessage.SubmittedConfirmation())
                  .children(
                    alertDialog.header(h.div).children(
                      alertDialog.title(h.h2).children("Transfer this workspace?"),
                      alertDialog.description(h.p).children(
                        "The new owner can remove you. Type ",
                        h.code(workspace),
                        " to confirm."
                      )
                    ),
                    h.label.class(labelClass).children(
                      "Workspace name",
                      alertDialog.initialFocus(h.input.class(inputClass).attrs({ autocomplete: "off", spellcheck: "false" }))
                        .value(model.typed)
                        .on("input", ({ value }) => AlertDialogTypeToConfirmMessage.UpdatedConfirmation({ value }))
                    ),
                    alertDialog.footer(h.div).children(
                      alertDialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Cancel"),
                      Button(h, { variant: "destructive", props: { type: "submit", disabled: model.typed !== workspace } })
                        .children("Transfer")
                    )
                  )
              )
            )
          )
        )
    })
})
