import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { Button, buttonVariants } from "#ui/button"
import { AlertDialog } from "#ui/alert-dialog"

const AlertDialogAsyncMessage = UiSchema.TaggedEnum({
  RequestedOpenAlertDialog: {},
  RequestedCloseAlertDialog: {},
  PressedRevoke: {},
  CompletedRevokeSessions: {}
})

const RevokeSessions = Command.make(
  "RevokeSessions",
  { args: {}, mode: "switch" },
  () => Effect.as(Effect.sleep("1500 millis"), AlertDialogAsyncMessage.CompletedRevokeSessions())
)

export const AlertDialogAsync = Html.component({
  name: "AlertDialogAsync",
  model: Schema.Struct({ open: Schema.Boolean, revoking: Schema.Boolean, sessions: Schema.Number }),
  message: AlertDialogAsyncMessage
}).make({
  init: () => ({ open: false, revoking: false, sessions: 4 }),
  update: {
    RequestedOpenAlertDialog: ($) => $.evolve({ open: true }),
    // Escape and Cancel are refused while the request runs.
    RequestedCloseAlertDialog: ($) => $.model.revoking ? $.model : $.evolve({ open: false }),
    PressedRevoke: ($) => $.evolve({ revoking: true }).run(RevokeSessions.make({})),
    CompletedRevokeSessions: ($) => $.evolve({ open: false, revoking: false, sessions: 1 })
  },
  view: (h, model) =>
    AlertDialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => AlertDialogAsyncMessage.RequestedOpenAlertDialog(),
        RequestedClose: () => AlertDialogAsyncMessage.RequestedCloseAlertDialog(),
        Settled: () => undefined
      },
      view: (alertDialog) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          alertDialog.trigger(
            h.button.class(buttonVariants({ variant: "outline" })).disabled(model.sessions === 1)
          ).children("Sign out everywhere"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
            model.sessions === 1 ? "Signed in on this device only" : `Signed in on ${model.sessions} devices`
          ),
          alertDialog.portal(h.div)?.children(
            alertDialog.backdrop(h.div),
            alertDialog.viewport(h.div).children(
              alertDialog.popup(h.div).children(
                alertDialog.header(h.div).children(
                  alertDialog.title(h.h2).children("Sign out of all other devices?"),
                  alertDialog.description(h.p).children(
                    "Every other session ends at once. You stay signed in here."
                  )
                ),
                alertDialog.footer(h.div).children(
                  Button(h, {
                    element: alertDialog.close(h.button),
                    variant: "outline",
                    props: { disabled: model.revoking }
                  }).children("Cancel"),
                  // While loading it is disabled but still focusable, so focus doesn't fall out of the dialog.
                  Button(h, { loading: model.revoking, onPress: AlertDialogAsyncMessage.PressedRevoke() })
                    .children(model.revoking ? "Signing out" : "Sign out")
                )
              )
            )
          )
        )
    })
})
