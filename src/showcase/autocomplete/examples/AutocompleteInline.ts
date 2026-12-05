import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Autocomplete } from "#ui/autocomplete"

const countries = [
  "Australia", "Austria", "Belgium", "Brazil", "Canada", "Denmark", "Finland", "France", "Germany", "Iceland",
  "Ireland", "Italy", "Japan", "Netherlands", "New Zealand", "Norway", "Portugal", "Spain", "Sweden",
  "Switzerland", "United Kingdom", "United States"
].map((label) => ({ value: label, label }))

const AutocompleteInlineMessage = UiSchema.TaggedEnum({
  RequestedOpenCountries: {},
  RequestedCloseCountries: {},
  UpdatedCountry: { country: Schema.String }
})

export const AutocompleteInline = Html.component({
  name: "AutocompleteInline",
  model: Schema.Struct({ open: Schema.Boolean, country: Schema.String }),
  message: AutocompleteInlineMessage
}).make({
  init: () => ({ open: false, country: "" }),
  update: {
    RequestedOpenCountries: ($) => $.evolve({ open: true }),
    RequestedCloseCountries: ($) => $.evolve({ open: false }),
    UpdatedCountry: ($, { country }) => $.evolve({ country })
  },
  view: (h, model) =>
    // `mode: "both"` filters the list and shows the highlighted label in the input, the completed part selected.
    Autocomplete(h, {
      props: {
        open: model.open,
        value: model.country,
        items: countries,
        mode: "both",
        filter: "startsWith",
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => AutocompleteInlineMessage.RequestedOpenCountries(),
        RequestedClose: () => AutocompleteInlineMessage.RequestedCloseCountries(),
        Updated: ({ value }) => AutocompleteInlineMessage.UpdatedCountry({ country: value }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (autocomplete) =>
        h.div.class("flex flex-col").children(
          autocomplete.label(h.div).children("Country"),
          autocomplete.inputGroup(h.div).children(
            autocomplete.input(h.input).attr("placeholder", "Type “n” and press ↓"),
            autocomplete.trigger(h.button).attr("aria-label", "Show countries").children(autocomplete.icon(h.span))
          ),
          autocomplete.positioner(h.div).children(
            autocomplete.popup(h.div).children(
              autocomplete.empty(h.div).children("No country starts with that."),
              autocomplete.list(h.div).children(
                autocomplete.items.map(({ label, value }) =>
                  autocomplete.item({ element: h.div, value }).children(label)
                )
              )
            )
          )
        )
    })
})
