import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Menu } from "effect/ui/kit"
import { Schema } from "effect"
import { MenuItem, MenuPopup, MenuPositioner, MenuSeparator, MenuTrigger } from "#ui/menu"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "#ui/table"

const File = Schema.Struct({ name: Schema.String, size: Schema.String, starred: Schema.Boolean })

const TableRowActionsMessage = UiSchema.TaggedEnum({
  RequestedOpenFileMenu: { name: Schema.String },
  RequestedCloseFileMenu: {},
  PickedFileAction: { name: Schema.String, action: Schema.String }
})

const items = [
  { value: "star", label: "Star" },
  { value: "duplicate", label: "Duplicate" },
  { value: "delete", label: "Delete" }
]

export const TableRowActions = Html.component({
  name: "TableRowActions",
  model: Schema.Struct({ files: Schema.Array(File), open: Schema.NullOr(Schema.String) }),
  message: TableRowActionsMessage
}).make({
  init: () => ({
    files: [
      { name: "Roadmap.pdf", size: "1.2 MB", starred: true },
      { name: "Budget.xlsx", size: "84 KB", starred: false },
      { name: "Logo.svg", size: "6 KB", starred: false }
    ],
    open: null
  }),
  update: {
    RequestedOpenFileMenu: ($, { name }) => $.evolve({ open: name }),
    RequestedCloseFileMenu: ($) => $.evolve({ open: null }),
    PickedFileAction: ($, { action, name }) =>
      $.evolve({
        files: (files) =>
          action === "delete"
            ? files.filter((file) => file.name !== name)
            : action === "duplicate"
            ? files.flatMap((file) => file.name === name ? [file, { ...file, name: `Copy of ${file.name}`, starred: false }] : [file])
            : files.map((file) => file.name === name ? { ...file, starred: !file.starred } : file)
      })
  },
  view: (h, model) =>
    TableContainer(h, { class: "max-w-md" }).children(
      Table(h).children(
        TableHeader(h).children(
          TableRow(h).children(
            TableHead(h).children("Name"),
            TableHead(h, { class: "text-right" }).children("Size"),
            TableHead(h, { class: "w-px" }).children(h.span.class("sr-only").children("Actions"))
          )
        ),
        TableBody(h).children(
          model.files.length === 0
            ? TableRow(h).children(
              TableCell(h, { class: "py-6 text-center text-muted-foreground" }).attr("colspan", "3").children("No files")
            )
            : model.files.map((file) =>
              TableRow(h).key(file.name).children(
                TableCell(h, { class: "font-medium" }).children(file.starred ? `★ ${file.name}` : file.name),
                TableCell(h, { class: "text-right text-muted-foreground tabular-nums" }).children(file.size),
                TableCell(h, { class: "py-1 text-right" }).children(
                  Menu(h, {
                    key: file.name,
                    props: {
                      open: model.open === file.name,
                      items: items.map((item) => item.value === "star" && file.starred ? { ...item, label: "Unstar" } : item),
                      align: "end",
                      sideOffset: 4
                    },
                    onEmit: {
                      RequestedOpen: () => TableRowActionsMessage.RequestedOpenFileMenu({ name: file.name }),
                      RequestedClose: () => TableRowActionsMessage.RequestedCloseFileMenu(),
                      Picked: ({ value }) => TableRowActionsMessage.PickedFileAction({ name: file.name, action: value }),
                      Highlighted: () => undefined,
                      RequestedQuery: () => undefined,
                      Settled: () => undefined
                    },
                    view: (menu) =>
                      h.div.children(
                        MenuTrigger(h, menu, { variant: "ghost", size: "icon-sm" })
                          .attr("aria-label", `Actions for ${file.name}`)
                          .children(
                            h.el("svg")
                              .attrs({ viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" })
                              .children(
                                h.el("circle").attrs({ cx: "5", cy: "12", r: "1.75" }),
                                h.el("circle").attrs({ cx: "12", cy: "12", r: "1.75" }),
                                h.el("circle").attrs({ cx: "19", cy: "12", r: "1.75" })
                              )
                          ),
                        MenuPositioner(h, menu).children(
                          MenuPopup(h, menu, { class: "min-w-36" }).children(
                            MenuItem(h, menu, { value: "star" }).children(file.starred ? "Unstar" : "Star"),
                            MenuItem(h, menu, { value: "duplicate" }).children("Duplicate"),
                            MenuSeparator(h, menu),
                            MenuItem(h, menu, { value: "delete", variant: "destructive" }).children("Delete")
                          )
                        )
                      )
                  })
                )
              )
            )
        )
      )
    )
})
