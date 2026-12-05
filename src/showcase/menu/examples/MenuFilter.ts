import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"

const MenuFilterMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  RequestedQueryMenu: { query: Schema.String },
  PickedMenuItem: { value: Schema.String, checked: Schema.Boolean }
})

const labels = [
  { value: "bug", label: "Bug" },
  { value: "documentation", label: "Documentation" },
  { value: "enhancement", label: "Enhancement" },
  { value: "good-first-issue", label: "Good first issue" },
  { value: "help-wanted", label: "Help wanted" },
  { value: "question", label: "Question" }
]

export const MenuFilter = Html.component({
  name: "MenuFilter",
  model: Schema.Struct({ open: Schema.Boolean, query: Schema.String, applied: Schema.Array(Schema.String) }),
  message: MenuFilterMessage
}).make({
  init: () => ({ open: false, query: "", applied: ["enhancement"] }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    RequestedQueryMenu: ($, { query }) => $.evolve({ query }),
    PickedMenuItem: ($, { checked, value }) =>
      $.evolve({ applied: (applied) => checked ? [...applied, value] : applied.filter((label) => label !== value) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        // Passing `query` turns filtering on, and focus stays in the input.
        props: { open: model.open, items: labels.map((label) => ({ ...label, checked: model.applied.includes(label.value) })), query: model.query, autoHighlight: true, align: "start", sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => MenuFilterMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuFilterMessage.RequestedCloseMenu(),
          RequestedQuery: ({ query }) => MenuFilterMessage.RequestedQueryMenu({ query }),
          Picked: ({ checked, value }) => MenuFilterMessage.PickedMenuItem({ value, checked: checked === true }),
          Highlighted: () => undefined,
          Settled: () => undefined
        },
        view: (menu) =>
          h.div.children(
            menu.trigger({ element: h.button }).children("Labels", menu.chevron(h.span)),
            menu.positioner(h.div).children(
              menu.popup(h.div).children(
                menu.input(h.input.attrs({ placeholder: "Filter labels…", "aria-label": "Filter labels…" })),
                menu.list(h.div).children(
                  labels.map(({ label, value }) =>
                    menu.checkboxItem({ element: h.div, value }).children(label)
                  )
                ),
                menu.empty(h.div)?.children("No label found")
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.applied.length === 0 ? "No labels" : `Labels: ${model.applied.join(", ")}`
      )
    )
})
