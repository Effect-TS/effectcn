import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "#ui/empty"
import { Input } from "#ui/input"

const people = ["Ada Moreau", "Grace Okafor", "Linus Berg", "Mira Santos", "Noor Haddad", "Theo Lindqvist"] as const

const EmptyNoResultsMessage = UiSchema.TaggedEnum({
  UpdatedQuery: { value: Schema.String },
  PressedClearSearch: {}
})

export const EmptyNoResults = Html.component({
  name: "EmptyNoResults",
  model: Schema.Struct({ query: Schema.String }),
  message: EmptyNoResultsMessage
}).make({
  init: () => ({ query: "zara" }),
  update: {
    UpdatedQuery: ($, { value }) => $.evolve({ query: () => value }),
    PressedClearSearch: ($) => $.evolve({ query: () => "" })
  },
  view: (h, model) => {
    const matches = people.filter((name) => name.toLowerCase().includes(model.query.trim().toLowerCase()))
    return h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      Input(h, {
        props: { value: model.query },
        onUpdate: ({ value }) => EmptyNoResultsMessage.UpdatedQuery({ value })
      }).attrs({ type: "search", placeholder: "Search people", "aria-label": "Search people" }),
      matches.length === 0
        ? Empty(h, { variant: "outline" }).children(
          EmptyHeader(h).children(
            EmptyMedia(h, { variant: "icon" }).children(
              h.el("svg")
                .attrs({
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
                .children(h.el("path").attr("d", "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"))
            ),
            EmptyTitle(h).children("No people found"),
            EmptyDescription(h).children(`Nobody matches "${model.query}". Check the spelling or clear the search.`)
          ),
          EmptyContent(h).children(
            Button(h, { variant: "outline", size: "sm", onPress: EmptyNoResultsMessage.PressedClearSearch() })
              .children("Clear search")
          )
        )
        : h.ul.class("divide-y divide-border rounded-lg border text-[13px]").children(
          ...matches.map((name) => h.li.key(name).class("px-3 py-2").children(name))
        )
    )
  }
})
