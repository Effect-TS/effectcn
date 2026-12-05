import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Accordion, AccordionItem } from "#ui/accordion"

const AccordionCardMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const settings = [
  {
    id: "profile",
    title: "Profile",
    body: ["Your name and picture are shown to everyone in the workspace.", "Your email stays private."]
  },
  {
    id: "notifications",
    title: "Notifications",
    body: ["Mentions and replies arrive by email.", "Everything else waits in the weekly digest."]
  },
  {
    id: "security",
    title: "Security",
    body: ["Two-factor sign-in is on.", "The last sign-in was from Oslo, two hours ago."]
  }
]

export const AccordionCard = Html.component({
  name: "AccordionCard",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionCardMessage
}).make({
  init: () => ({ open: ["notifications"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open, variant: "card" },
      onEmit: { Toggled: ({ value }) => AccordionCardMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        accordion.root(h.div.class("max-w-md")).children(
          settings.map((section) =>
            AccordionItem(h, {
              key: section.id,
              props: { value: section.id },
              view: (item) =>
                item.root(h.div).children(
                  item.header(h.h3).children(
                    item.trigger(h.button).children(section.title)
                  ),
                  item.panel(h.div)?.children(
                    item.content(h.div).children(
                      section.body.map((line) => h.p.children(line))
                    )
                  )
                )
            })
          )
        )
    })
})
