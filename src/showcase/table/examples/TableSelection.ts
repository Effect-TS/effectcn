import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Checkbox } from "effect/ui/kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxRoot } from "#ui/checkbox"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "#ui/table"

const TableSelectionMessage = UiSchema.TaggedEnum({
  ToggledAllPeople: { checked: Schema.Boolean },
  ToggledPerson: { email: Schema.String, checked: Schema.Boolean }
})

const people = [
  { name: "Ada Lindqvist", email: "ada@example.com", role: "Owner" },
  { name: "Theo Marsh", email: "theo@example.com", role: "Editor" },
  { name: "Grace Okafor", email: "grace@example.com", role: "Editor" },
  { name: "Linus Berg", email: "linus@example.com", role: "Viewer" }
]

export const TableSelection = Html.component({
  name: "TableSelection",
  model: Schema.Struct({ selected: Schema.Array(Schema.String) }),
  message: TableSelectionMessage
}).make({
  init: () => ({ selected: ["theo@example.com"] }),
  update: {
    ToggledAllPeople: ($, { checked }) => $.evolve({ selected: checked ? people.map(({ email }) => email) : [] }),
    ToggledPerson: ($, { checked, email }) =>
      $.evolve({
        selected: (selected) => checked ? [...selected, email] : selected.filter((other) => other !== email)
      })
  },
  view: (h, model) => {
    const all = model.selected.length === people.length
    const some = model.selected.length > 0 && !all

    return h.div.class("flex w-full max-w-xl flex-col gap-3").children(
      TableContainer(h, { class: "rounded-lg border" }).children(
        Table(h).children(
          TableHeader(h).children(
            TableRow(h).children(
              TableHead(h).children(
                Checkbox(h, {
                  key: "all",
                  props: { checked: all, indeterminate: some },
                  onEmit: { Toggled: ({ checked }) => TableSelectionMessage.ToggledAllPeople({ checked }) },
                  view: (checkbox) =>
                    CheckboxRoot(h, checkbox).attr("aria-label", "Select all").children(CheckboxIndicator(h, checkbox))
                })
              ),
              TableHead(h).children("Name"),
              TableHead(h).children("Email"),
              TableHead(h).children("Role")
            )
          ),
          TableBody(h).children(
            people.map((person) => {
              const selected = model.selected.includes(person.email)
              return TableRow(h, { selected }).key(person.email).children(
                TableCell(h).children(
                  Checkbox(h, {
                    key: person.email,
                    props: { checked: selected },
                    onEmit: {
                      Toggled: ({ checked }) => TableSelectionMessage.ToggledPerson({ email: person.email, checked })
                    },
                    view: (checkbox) =>
                      CheckboxRoot(h, checkbox).attr("aria-label", `Select ${person.name}`).children(
                        CheckboxIndicator(h, checkbox)
                      )
                  })
                ),
                TableCell(h, { class: "font-medium" }).children(person.name),
                TableCell(h, { class: "text-muted-foreground" }).children(person.email),
                TableCell(h).children(person.role)
              )
            })
          )
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").attr("role", "status").children(
        `${model.selected.length} of ${people.length} selected`
      )
    )
  }
})
