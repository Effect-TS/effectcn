import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Accordion, AccordionItem } from "#ui/accordion"

const AccordionFaqMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const questions = [
  {
    id: "accessible",
    question: "Is it accessible?",
    answer: "Yes. Each trigger is a native button inside a heading, and the open panel is a region named by it."
  },
  {
    id: "styled",
    question: "Is it styled?",
    answer: "The kit is headless: it sets the ARIA and data attributes, and ui/accordion.ts styles its parts."
  },
  {
    id: "animated",
    question: "Is it animated?",
    answer: "Yes. The panel gets its content's height as a CSS variable, so a plain transition on height opens and closes it."
  }
]

export const AccordionFaq = Html.component({
  name: "AccordionFaq",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionFaqMessage
}).make({
  init: () => ({ open: ["accessible"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionFaqMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        accordion.root(h.div.class("max-w-md")).children(
          questions.map((entry) =>
            AccordionItem(h, {
              key: entry.id,
              props: { value: entry.id },
              view: (item) =>
                item.root(h.div).children(
                  item.header(h.h3).children(item.trigger(h.button).children(entry.question)),
                  item.panel(h.div)?.children(item.content(h.div).children(entry.answer))
                )
            })
          )
        )
    })
})
