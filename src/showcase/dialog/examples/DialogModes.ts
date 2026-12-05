import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Dialog } from "#ui/dialog"

const Mode = Schema.Literals(["modal", "trap-focus", "non-modal"])

const DialogModesMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: { mode: Mode },
  RequestedCloseDialog: {},
  ClickedPageButton: {}
})

const modes = [
  {
    mode: "modal",
    modal: true,
    label: "Modal",
    text: "The page behind takes no presses and doesn't scroll, and Tab stays inside."
  },
  {
    mode: "trap-focus",
    modal: "trap-focus",
    label: "Trap focus",
    text: "Tab stays inside, but the page still scrolls and takes clicks. A press outside closes the dialog."
  },
  {
    mode: "non-modal",
    modal: false,
    label: "Non-modal",
    text: "The page stays usable. The dialog closes when you press outside or when focus leaves it."
  }
] as const

export const DialogModes = Html.component({
  name: "DialogModes",
  model: Schema.Struct({ open: Schema.NullOr(Mode), presses: Schema.Number }),
  message: DialogModesMessage
}).make({
  init: () => ({ open: null, presses: 0 }),
  update: {
    RequestedOpenDialog: ($, { mode }) => $.evolve({ open: mode }),
    RequestedCloseDialog: ($) => $.evolve({ open: null }),
    ClickedPageButton: ($) => $.evolve({ presses: (presses) => presses + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...modes.map(({ label, modal, mode, text }) =>
          Dialog(h, {
            key: mode,
            props: { open: model.open === mode, modal },
            onEmit: {
              RequestedOpen: () => DialogModesMessage.RequestedOpenDialog({ mode }),
              RequestedClose: () => DialogModesMessage.RequestedCloseDialog(),
              Settled: () => undefined
            },
            view: (dialog) =>
              h.div(
                dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(label),
                dialog.portal(h.div)?.children(
                  // Only the modal dims the page: the other two leave it in use.
                  modal === true && dialog.backdrop(h.div),
                  dialog.viewport(h.div).children(
                    dialog.popup(h.div).children(
                      dialog.header(h.div).children(
                        dialog.title(h.h2).children(label),
                        dialog.description(h.p).children(text)
                      ),
                      dialog.footer(h.div).children(
                        dialog.close(h.button.class(buttonVariants())).children("Close")
                      )
                    )
                  )
                )
              )
          })
        )
      ),
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        h.button.class(buttonVariants({ variant: "secondary" }))
          .on("click", DialogModesMessage.ClickedPageButton())
          .children("A button on the page"),
        h.span.class("m-0 text-xs text-muted-foreground tabular-nums").children(`Pressed ${model.presses} times`)
      )
    )
})
