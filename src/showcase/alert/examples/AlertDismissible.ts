import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Alert, AlertClose, AlertDescription, AlertTitle } from "#ui/alert"
import { Button } from "#ui/button"

const notices = [
  {
    id: "two-factor",
    variant: "info",
    title: "Turn on two-factor sign-in",
    text: "Add a second step so a stolen password isn't enough."
  },
  {
    id: "export",
    variant: "success",
    title: "Your export is ready",
    text: "We emailed a download link to ada@example.com."
  }
] as const

const AlertDismissibleMessage = UiSchema.TaggedEnum({
  DismissedNotice: { id: Schema.String },
  PressedShowNotices: {}
})

export const AlertDismissible = Html.component({
  name: "AlertDismissible",
  model: Schema.Struct({ dismissed: Schema.Array(Schema.String) }),
  message: AlertDismissibleMessage
}).make({
  init: () => ({ dismissed: [] }),
  update: {
    DismissedNotice: ($, { id }) => $.evolve({ dismissed: (dismissed) => [...dismissed, id] }),
    PressedShowNotices: ($) => $.evolve({ dismissed: () => [] })
  },
  view: (h, model) => {
    const visible = notices.filter(({ id }) => !model.dismissed.includes(id))
    return h.div.class("flex w-full max-w-md flex-col items-center gap-3").children(
      ...visible.map(({ id, text, title, variant }) =>
        Alert(h, { variant }).key(id).children(
          AlertTitle(h).children(title),
          AlertDescription(h).children(text),
          AlertClose(h, { label: `Dismiss: ${title}` }).on("click", AlertDismissibleMessage.DismissedNotice({ id }))
        )
      ),
      visible.length === 0
        ? Button(h, { variant: "outline", size: "sm", onPress: AlertDismissibleMessage.PressedShowNotices() })
          .children("Show the notices again")
        : null
    )
  }
})
