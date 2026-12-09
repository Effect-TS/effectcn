import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Alert, AlertDescription, AlertTitle } from "#ui/alert"

const alerts = [
  {
    variant: "default",
    title: "New version available",
    text: "Reload the page to get the latest features.",
    d: "M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"
  },
  {
    variant: "info",
    title: "Invitations are now in Settings",
    text: "Find them under Team, next to roles and billing.",
    d: "M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"
  },
  {
    variant: "success",
    title: "Payment received",
    text: "Invoice 0412 was paid on 3 December.",
    d: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM8 12l3 3 5-6"
  },
  {
    variant: "warning",
    title: "Your storage is 90% full",
    text: "Uploads stop when it's full. Free up space or upgrade.",
    d: "M12 9v4M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"
  },
  {
    variant: "destructive",
    title: "Your card was declined",
    text: "Update your payment method to keep your plan.",
    d: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM15 9l-6 6M9 9l6 6"
  }
] as const

export const AlertVariants = Html.component({
  name: "AlertVariants",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-md flex-col gap-3").children(
      ...alerts.map(({ d, text, title, variant }) =>
        Alert(h, { variant }).children(
          h.el("svg")
            .attrs({
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "aria-hidden": "true"
            })
            .children(h.el("path").attr("d", d)),
          AlertTitle(h).children(title),
          AlertDescription(h).children(text)
        )
      )
    )
})
