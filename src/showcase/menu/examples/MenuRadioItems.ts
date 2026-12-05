import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"

const MenuRadioItemsMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedMenuItem: { value: Schema.String }
})

const fields = [
  { value: "name", label: "Name" },
  { value: "modified", label: "Date modified" },
  { value: "size", label: "Size" }
]

const orders = [
  { value: "ascending", label: "Ascending" },
  { value: "descending", label: "Descending" }
]

export const MenuRadioItems = Html.component({
  name: "MenuRadioItems",
  model: Schema.Struct({ open: Schema.Boolean, field: Schema.String, order: Schema.String }),
  message: MenuRadioItemsMessage
}).make({
  init: () => ({ open: false, field: "modified", order: "descending" }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedMenuItem: ($, { value }) =>
      orders.some((order) => order.value === value) ? $.evolve({ order: value }) : $.evolve({ field: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        props: {
          open: model.open,
          items: [
            ...fields.map((field) => ({ ...field, checked: field.value === model.field })),
            ...orders.map((order) => ({ ...order, checked: order.value === model.order }))
          ],
          align: "start",
          sideOffset: 6
        },
        onEmit: {
          RequestedOpen: () => MenuRadioItemsMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuRadioItemsMessage.RequestedCloseMenu(),
          Picked: ({ value }) => MenuRadioItemsMessage.PickedMenuItem({ value }),
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
          Settled: () => undefined
        },
        view: (menu) => {
          const radioItem = ({ label, value }: { readonly value: string; readonly label: string }) =>
            menu.radioItem({ element: h.div, value }).children(label)
          return h.div.children(
            menu.trigger({ element: h.button }).children("Sort", menu.chevron(h.span)),
            menu.positioner(h.div).children(
              menu.popup(h.div).children(
                menu.groupLabel({ element: h.div, group: "field" }).children("Sort by"),
                menu.radioGroup(h.div.attr("aria-label", "Sort by")).children(
                  fields.map(radioItem)
                ),
                menu.separator(h.div),
                menu.groupLabel({ element: h.div, group: "order" }).children("Order"),
                menu.radioGroup(h.div.attr("aria-label", "Order")).children(
                  orders.map(radioItem)
                )
              )
            )
          )
        }
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Sorted by ${model.field}, ${model.order}`)
    )
})
