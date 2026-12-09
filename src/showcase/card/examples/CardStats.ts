import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "#ui/card"

const stats = [
  { label: "Revenue", value: "$45,231", change: "+20.1%", up: true },
  { label: "Subscriptions", value: "2,350", change: "+180", up: true },
  { label: "Churn", value: "1.8%", change: "-0.4%", up: true },
  { label: "Open tickets", value: "37", change: "+12", up: false }
]

export const CardStats = Html.component({
  name: "CardStats",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("grid w-full max-w-2xl grid-cols-2 gap-3 md:grid-cols-4").children(
      stats.map(({ change, label, up, value }) =>
        Card(h, { size: "sm" }).key(label).children(
          CardHeader(h).children(
            CardDescription(h, { class: "text-xs" }).children(label),
            CardTitle(h, { class: "text-2xl tabular-nums" }).children(value)
          ),
          CardContent(h).children(
            h.span.class(up ? "text-xs font-medium text-success" : "text-xs font-medium text-destructive")
              .children(`${change} from last month`)
          )
        )
      )
    )
})
