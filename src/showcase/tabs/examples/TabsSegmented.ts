import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Tabs } from "#ui/tabs"

const plans = [
  { value: "monthly", label: "Monthly", price: "$12", note: "per seat, billed every month" },
  { value: "yearly", label: "Yearly", price: "$10", note: "per seat, billed once a year" },
  { value: "lifetime", label: "Lifetime", price: "$290", note: "per seat, paid once" }
]

const TabsSegmentedMessage = UiSchema.TaggedEnum({ SelectedPlan: { value: Schema.String } })

export const TabsSegmented = Html.component({
  name: "TabsSegmented",
  model: Schema.Struct({ plan: Schema.String }),
  message: TabsSegmentedMessage
}).make({
  init: () => ({ plan: "monthly" }),
  update: {
    SelectedPlan: ($, { value }) => $.evolve({ plan: value })
  },
  view: (h, model) =>
    Tabs(h, {
      props: { value: model.plan, tabs: plans.map(({ value }) => ({ value })), variant: "segmented" },
      onEmit: { Selected: ({ value }) => TabsSegmentedMessage.SelectedPlan({ value }) },
      view: (tabs) =>
        tabs.root(h.div.class("w-auto items-center")).children(
          tabs.list(h.div).children(
            tabs.indicator(h.span),
            plans.map(({ label, value }) => tabs.tab({ element: h.button, value }).children(label))
          ),
          plans.map(({ note, price, value }) =>
            tabs.panel({ element: h.div, value })?.children(
              h.p.class("m-0 text-3xl font-semibold tabular-nums").children(price),
              h.p.class("m-0 text-[13px] text-muted-foreground").children(note)
            )
          )
        )
    })
})
