import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "#ui/card"

const variants = [
  { variant: "default", title: "Default", text: "A border, the card colour and a soft shadow." },
  { variant: "outline", title: "Outline", text: "Only a border, on whatever is behind it." },
  { variant: "muted", title: "Muted", text: "A quiet fill for secondary content." }
] as const

export const CardVariants = Html.component({
  name: "CardVariants",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-2xl flex-col gap-3").children(
      h.div.class("grid gap-3 sm:grid-cols-3").children(
        variants.map(({ text, title, variant }) =>
          Card(h, { variant }).key(variant).children(
            CardHeader(h).children(CardTitle(h).children(title), CardDescription(h).children(text))
          )
        )
      ),
      h.div.class("grid gap-3 sm:grid-cols-3").children(
        variants.map(({ title, variant }) =>
          Card(h, { variant, size: "sm" }).key(variant).children(
            CardHeader(h).children(CardTitle(h, { class: "text-[13px]" }).children(`${title}, compact`)),
            CardContent(h).children(h.p.class("m-0 text-muted-foreground").children("Tighter padding with size sm."))
          )
        )
      )
    )
})
