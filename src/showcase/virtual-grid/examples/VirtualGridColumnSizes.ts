import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { VirtualGrid } from "effect/ui/kit"
import { Schema } from "effect"
import {
  VirtualGridBody,
  VirtualGridCell,
  VirtualGridHeader,
  VirtualGridHeaderCell,
  VirtualGridRow,
  VirtualGridTable,
  VirtualGridViewport
} from "#ui/virtual-grid"

const firstNames = ["Ada", "Theo", "Mira", "Noor", "Grace", "Linus", "Iris", "Omar", "Sana", "Felix"]
const lastNames = ["Moreau", "Lindqvist", "Santos", "Haddad", "Okafor", "Berg", "Tanaka", "Reyes", "Novak", "Quinn"]
const teams = ["Design", "Platform", "Growth", "Support", "Billing", "Mobile"]
const cities = ["Lisbon", "Oslo", "Nairobi", "Montreal", "Osaka", "Bogotá", "Tallinn", "Auckland"]
const roles = ["Engineer", "Designer", "Manager", "Analyst", "Writer"]

const columns = [
  { title: "ID", width: 88 },
  { title: "Name", width: 180 },
  { title: "Email", width: 240 },
  { title: "Team", width: 112 },
  { title: "Role", width: 112 },
  { title: "City", width: 120 },
  { title: "Started", width: 112 },
  { title: "Tickets", width: 88 },
  { title: "Rating", width: 88 },
  { title: "Status", width: 104 }
] as const

const rowCount = 20_000

const cell = (row: number, column: number): string => {
  const first = firstNames[row % firstNames.length]!
  const last = lastNames[(row * 7) % lastNames.length]!
  switch (column) {
    case 0:
      return `EMP-${String(row + 1).padStart(5, "0")}`
    case 1:
      return `${first} ${last}`
    case 2:
      return `${first}.${last}${row % 97}@example.com`.toLowerCase()
    case 3:
      return teams[(row * 5) % teams.length]!
    case 4:
      return roles[(row * 3) % roles.length]!
    case 5:
      return cities[(row * 11) % cities.length]!
    case 6:
      return `20${String(10 + (row % 16)).padStart(2, "0")}-${String(1 + (row % 12)).padStart(2, "0")}`
    case 7:
      return String((row * 37) % 400)
    case 8:
      return (3 + ((row * 13) % 21) / 10).toFixed(1)
    default:
      return row % 9 === 0 ? "Away" : "Active"
  }
}

const VirtualGridColumnSizesMessage = UiSchema.TaggedEnum({
  ScrolledPeople: { first: Schema.Number, last: Schema.Number }
})

export const VirtualGridColumnSizes = Html.component({
  name: "VirtualGridColumnSizes",
  model: Schema.Struct({ first: Schema.Number, last: Schema.Number }),
  message: VirtualGridColumnSizesMessage
}).make({
  init: () => ({ first: 0, last: 0 }),
  update: {
    ScrolledPeople: (_, { first, last }) => ({ first, last })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-2xl flex-col gap-2").children(
      VirtualGrid(h, {
        props: {
          rows: { count: rowCount, size: 36, initialCount: 10, firstPosition: 2, setSize: rowCount + 1 },
          columns: { count: columns.length, size: 120, sizes: columns.map((column) => column.width), initialCount: 5 }
        },
        onEmit: (event) =>
          event._tag === "ScrolledRows"
            ? VirtualGridColumnSizesMessage.ScrolledPeople({ first: event.first, last: event.last })
            : undefined,
        view: (virtualGrid) =>
          VirtualGridViewport(h, virtualGrid, { class: "h-72" }).children(
            VirtualGridTable(h, virtualGrid).attr("aria-label", "People").children(
              VirtualGridHeader(h).children(
                virtualGrid.columns.map((column) =>
                  VirtualGridHeaderCell(h, virtualGrid, {
                    index: column,
                    class: column === 7 || column === 8 ? "justify-end" : ""
                  }).children(columns[column]!.title)
                )
              ),
              VirtualGridBody(h, virtualGrid).children(
                virtualGrid.rows.map((row) =>
                  VirtualGridRow(h, virtualGrid, { index: row }).children(
                    virtualGrid.columns.map((column) =>
                      VirtualGridCell(h, virtualGrid, {
                        index: column,
                        class: column === 0
                          ? "font-mono text-xs text-muted-foreground"
                          : column === 7 || column === 8
                          ? "justify-end tabular-nums"
                          : column === 9 && row % 9 === 0
                          ? "text-warning"
                          : column === 9
                          ? "text-success"
                          : ""
                      }).children(cell(row, column))
                    )
                  )
                )
              )
            )
          )
      }),
      h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
        model.last === 0
          ? `${rowCount.toLocaleString("en-US")} people`
          : `Showing ${(model.first + 1).toLocaleString("en-US")}–${(model.last + 1).toLocaleString("en-US")} of ${rowCount.toLocaleString("en-US")}`
      )
    )
})
