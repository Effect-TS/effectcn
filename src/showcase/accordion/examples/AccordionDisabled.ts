import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Accordion, AccordionItem } from "#ui/accordion"

const AccordionDisabledMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const plans = [
  { id: "free", title: "Free", body: "One project, community support and 1 GB of storage.", disabled: false },
  { id: "team", title: "Team", body: "Unlimited projects, roles and 100 GB of storage.", disabled: false },
  { id: "enterprise", title: "Enterprise (coming soon)", body: "Single sign-on and audit logs.", disabled: true }
]

export const AccordionDisabled = Html.component({
  name: "AccordionDisabled",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionDisabledMessage
}).make({
  init: () => ({ open: ["free"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionDisabledMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        accordion.root(h.div.class("max-w-md")).children(
          plans.map((plan) =>
            AccordionItem(h, {
              key: plan.id,
              props: { value: plan.id, disabled: plan.disabled },
              view: (item) =>
                item.root(h.div).children(
                  item.header(h.h3).children(
                    item.trigger(h.button).children(plan.title)
                  ),
                  item.panel(h.div)?.children(
                    item.content(h.div).children(plan.body)
                  )
                )
            })
          )
        )
    })
})
