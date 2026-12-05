import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Combobox } from "#ui/combobox"

const labels = [
  { value: "bug", label: "Bug" },
  { value: "feature", label: "Feature" },
  { value: "docs", label: "Documentation" },
  { value: "design", label: "Design" },
  { value: "performance", label: "Performance" },
  { value: "security", label: "Security" },
  { value: "good-first-issue", label: "Good first issue" }
]

const ComboboxMultipleMessage = UiSchema.TaggedEnum({
  RequestedOpenLabels: {},
  RequestedCloseLabels: {},
  PickedLabels: { labels: Schema.Array(Schema.String) },
  RequestedInputValueLabels: { text: Schema.String }
})

export const ComboboxMultiple = Html.component({
  name: "ComboboxMultiple",
  model: Schema.Struct({
    open: Schema.Boolean,
    labels: Schema.Array(Schema.String),
    text: Schema.String
  }),
  message: ComboboxMultipleMessage
}).make({
  init: () => ({ open: false, labels: ["bug", "design"], text: "" }),
  update: {
    RequestedOpenLabels: ($) => $.evolve({ open: true }),
    RequestedCloseLabels: ($) => $.evolve({ open: false }),
    PickedLabels: ($, { labels }) => $.evolve({ labels }),
    RequestedInputValueLabels: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    Combobox(h, {
      props: {
        open: model.open,
        value: model.labels,
        inputValue: model.text,
        items: labels,
        multiple: true,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxMultipleMessage.RequestedOpenLabels(),
        RequestedClose: () => ComboboxMultipleMessage.RequestedCloseLabels(),
        Picked: ({ value }) => ComboboxMultipleMessage.PickedLabels({ labels: Array.isArray(value) ? value : [] }),
        RequestedInputValue: ({ inputValue }) => ComboboxMultipleMessage.RequestedInputValueLabels({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.class("flex flex-col").children(
          combobox.label(h.div).children("Labels"),
          combobox.inputGroup(h.div).children(
            // Backspace in the empty input removes the last chip, and ArrowLeft moves onto the chips.
            combobox.chips(h.div).children(
              combobox.selectedItems.map(({ label, value }) =>
                combobox.chip({ element: h.div, value }).children(
                  label,
                  combobox.chipRemove({ element: h.button.attr("aria-label", `Remove ${label}`), value })
                )
              ),
              combobox.input(h.input).attr("placeholder", model.labels.length === 0 ? "Add labels" : undefined)
            )
          ),
          combobox.positioner(h.div).children(
            combobox.popup(h.div).children(
              combobox.empty(h.div).children("No labels found."),
              combobox.list(h.div).children(
                combobox.items.map(({ label, value }) =>
                  combobox.item({ element: h.div, value }).children(
                    label,
                    combobox.itemIndicator({ element: h.span, value })
                  )
                )
              )
            )
          )
        )
    })
})
