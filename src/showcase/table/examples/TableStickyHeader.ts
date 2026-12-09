import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "#ui/table"

const cities = [
  ["Lisbon", "Portugal", "545,000"],
  ["Porto", "Portugal", "232,000"],
  ["Madrid", "Spain", "3,332,000"],
  ["Valencia", "Spain", "792,000"],
  ["Lyon", "France", "522,000"],
  ["Marseille", "France", "873,000"],
  ["Turin", "Italy", "848,000"],
  ["Bologna", "Italy", "390,000"],
  ["Ghent", "Belgium", "265,000"],
  ["Utrecht", "Netherlands", "361,000"],
  ["Aarhus", "Denmark", "285,000"],
  ["Bergen", "Norway", "286,000"],
  ["Gothenburg", "Sweden", "604,000"],
  ["Tampere", "Finland", "249,000"]
] as const

export const TableStickyHeader = Html.component({
  name: "TableStickyHeader",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    TableContainer(h, { class: "max-h-64 max-w-md rounded-lg border" })
      .attrs({ tabindex: "0", role: "region", "aria-label": "Cities" })
      .children(
        Table(h).children(
          TableHeader(h, { sticky: true }).children(
            TableRow(h).children(
              TableHead(h).children("City"),
              TableHead(h).children("Country"),
              TableHead(h, { class: "text-right" }).children("Population")
            )
          ),
          TableBody(h).children(
            cities.map(([city, country, population]) =>
              TableRow(h).key(city).children(
                TableCell(h, { class: "font-medium" }).children(city),
                TableCell(h, { class: "text-muted-foreground" }).children(country),
                TableCell(h, { class: "text-right tabular-nums" }).children(population)
              )
            )
          )
        )
      )
})
