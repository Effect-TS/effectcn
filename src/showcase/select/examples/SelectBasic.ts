import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Select } from "#ui/select"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "grapes", label: "Grapes" },
  { value: "pineapple", label: "Pineapple" }
]

const SelectBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenFruit: {},
  RequestedCloseFruit: {},
  PickedFruit: { fruit: Schema.NullOr(Schema.String) }
})

export const SelectBasic = Html.component({
  name: "SelectBasic",
  model: Schema.Struct({ open: Schema.Boolean, fruit: Schema.NullOr(Schema.String) }),
  message: SelectBasicMessage
}).make({
  init: () => ({ open: false, fruit: null }),
  update: {
    RequestedOpenFruit: ($) => $.evolve({ open: true }),
    RequestedCloseFruit: ($) => $.evolve({ open: false }),
    PickedFruit: ($, { fruit }) => $.evolve({ fruit })
  },
  view: (h, model) =>
    Select(h, {
      props: { open: model.open, value: model.fruit, items: fruits, placeholder: "Select a fruit" },
      onEmit: {
        RequestedOpen: () => SelectBasicMessage.RequestedOpenFruit(),
        RequestedClose: () => SelectBasicMessage.RequestedCloseFruit(),
        Picked: ({ value }) => SelectBasicMessage.PickedFruit({ fruit: typeof value === "string" ? value : null }),
        Settled: () => undefined
      },
      view: (select) =>
        h.div.children(
          select.trigger(h.button).attr("aria-label", "Fruit").children(
            select.value(h.span),
            select.icon(h.span)
          ),
          select.positioner(h.div).children(
            select.popup(h.div).children(
              fruits.map(({ label, value }) =>
                select.item({ element: h.div, value }).children(
                  select.itemText(h.div).children(label),
                  select.itemIndicator({ element: h.span, value })
                )
              )
            )
          )
        )
    })
})
