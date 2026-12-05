import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"
import { Menubar } from "#ui/menubar"

const MenubarSubmenuMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  RequestedOpenSubmenu: { submenu: Schema.String },
  RequestedCloseSubmenu: { submenu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

interface Entry {
  readonly value: string
  readonly label: string
  readonly submenu?: ReadonlyArray<{ readonly value: string; readonly label: string }>
}

const menus: ReadonlyArray<{ readonly name: string; readonly items: ReadonlyArray<Entry> }> = [
  {
    name: "File",
    items: [
      { value: "new", label: "New file" },
      {
        value: "open-recent",
        label: "Open recent",
        submenu: [
          { value: "recent-notes", label: "notes.md" },
          { value: "recent-todo", label: "todo.md" },
          { value: "recent-draft", label: "draft.md" }
        ]
      },
      {
        value: "export",
        label: "Export as",
        submenu: [
          { value: "export-pdf", label: "PDF" },
          { value: "export-html", label: "HTML" }
        ]
      },
      { value: "close", label: "Close window" }
    ]
  },
  {
    name: "Edit",
    items: [
      { value: "undo", label: "Undo" },
      { value: "redo", label: "Redo" },
      {
        value: "find",
        label: "Find",
        submenu: [
          { value: "find-in-file", label: "Find in file…" },
          { value: "find-in-project", label: "Find in project…" },
          { value: "replace", label: "Replace…" }
        ]
      }
    ]
  }
]

export const MenubarSubmenu = Html.component({
  name: "MenubarSubmenu",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.String),
    submenu: Schema.NullOr(Schema.String),
    picked: Schema.NullOr(Schema.String)
  }),
  message: MenubarSubmenuMessage
}).make({
  init: () => ({ open: null, submenu: null, picked: null }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu, submenu: null }),
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null, submenu: null }) : $.model,
    RequestedOpenSubmenu: ($, { submenu }) => $.evolve({ submenu }),
    RequestedCloseSubmenu: ($, { submenu }) => $.model.submenu === submenu ? $.evolve({ submenu: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) => {
    const reports = {
      Picked: ({ value }: { readonly value: string }) => MenubarSubmenuMessage.PickedMenuItem({ value }),
      Highlighted: () => undefined,
      RequestedQuery: () => undefined,
      Settled: () => undefined
    }
    return h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        props: {},
        view: (menubar) =>
          menubar.root(h.div.attr("aria-label", "Editor")).children(
            menus.map(({ items, name }) =>
              Menu(h, {
                key: name,
                props: { variant: "menubar", open: model.open === name, items, sideOffset: 6 },
                onEmit: {
                  ...reports,
                  RequestedOpen: () => MenubarSubmenuMessage.RequestedOpenMenu({ menu: name }),
                  RequestedClose: () => MenubarSubmenuMessage.RequestedCloseMenu({ menu: name })
                },
                view: (menu) =>
                  h.div.children(
                    menu.trigger({ element: h.button }).children(name),
                    menu.positioner(h.div).children(
                      menu.popup(h.div).children(
                        items.map(({ label, submenu, value }) =>
                          submenu === undefined
                            ? menu.item({ element: h.div, value }).children(label)
                            : Menu(h, {
                              key: value,
                              props: {
                                open: model.submenu === value,
                                items: submenu,
                                parentItem: value,
                                sideOffset: 2,
                                alignOffset: -5
                              },
                              onEmit: {
                                ...reports,
                                RequestedOpen: () => MenubarSubmenuMessage.RequestedOpenSubmenu({ submenu: value }),
                                RequestedClose: () => MenubarSubmenuMessage.RequestedCloseSubmenu({ submenu: value })
                              },
                              view: (nested) =>
                                h.div.children(
                                  menu.item({ element: nested.submenuTrigger(h.div), value })
                                    .children(label),
                                  nested.positioner(h.div).children(
                                    nested.popup(h.div).children(
                                      submenu.map((item) =>
                                        nested.item({ element: h.div, value: item.value })
                                          .children(item.label)
                                      )
                                    )
                                  )
                                )
                            })
                        )
                      )
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Nothing picked yet" : `Picked ${model.picked}`)
    )
  }
})
