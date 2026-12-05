import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Combobox, ComboboxSearchIcon } from "#ui/combobox"

const assignees = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "alan", label: "Alan Turing" },
  { value: "barbara", label: "Barbara Liskov" },
  { value: "edsger", label: "Edsger Dijkstra" },
  { value: "grace", label: "Grace Hopper" },
  { value: "ken", label: "Ken Thompson" },
  { value: "margaret", label: "Margaret Hamilton" }
]

const ComboboxPopupInputMessage = UiSchema.TaggedEnum({
  RequestedOpenAssignee: {},
  RequestedCloseAssignee: {},
  PickedAssignee: { assignee: Schema.NullOr(Schema.String) },
  RequestedInputValueAssignee: { text: Schema.String }
})

export const ComboboxPopupInput = Html.component({
  name: "ComboboxPopupInput",
  model: Schema.Struct({
    open: Schema.Boolean,
    assignee: Schema.NullOr(Schema.String),
    text: Schema.String
  }),
  message: ComboboxPopupInputMessage
}).make({
  init: () => ({ open: false, assignee: null, text: "" }),
  update: {
    RequestedOpenAssignee: ($) => $.evolve({ open: true }),
    RequestedCloseAssignee: ($) => $.evolve({ open: false }),
    PickedAssignee: ($, { assignee }) => $.evolve({ assignee }),
    RequestedInputValueAssignee: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    // With `inputInPopup` the trigger is the combobox, the popup is a dialog, and opening focuses the input inside.
    Combobox(h, {
      props: {
        open: model.open,
        value: model.assignee,
        inputValue: model.text,
        items: assignees,
        inputInPopup: true,
        placeholder: "Assign to…",
        autoHighlight: true,
        align: "start",
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxPopupInputMessage.RequestedOpenAssignee(),
        RequestedClose: () => ComboboxPopupInputMessage.RequestedCloseAssignee(),
        Picked: ({ value }) =>
          ComboboxPopupInputMessage.PickedAssignee({ assignee: typeof value === "string" ? value : null }),
        RequestedInputValue: ({ inputValue }) =>
          ComboboxPopupInputMessage.RequestedInputValueAssignee({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.children(
          combobox.trigger(h.button).attr("aria-label", "Assignee").children(
            combobox.value(h.span),
            combobox.icon(h.span)
          ),
          combobox.positioner(h.div).children(
            combobox.popup(h.div).children(
              combobox.search(h.div).children(
                ComboboxSearchIcon(h),
                combobox.input(h.input).attrs({ placeholder: "Search people", "aria-label": "Search people" })
              ),
              combobox.empty(h.div).children("No one found."),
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
