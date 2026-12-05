import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"

const MenuSubmenuMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  RequestedOpenSubmenu: { submenu: Schema.String },
  RequestedCloseSubmenu: { submenu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

const items = [
  { value: "open", label: "Open" },
  { value: "share", label: "Share" },
  { value: "move", label: "Move to" },
  { value: "delete", label: "Delete" }
]

const submenus = [
  {
    parentItem: "share",
    label: "Share",
    items: [
      { value: "email", label: "Email link" },
      { value: "message", label: "Message" },
      { value: "copy-link", label: "Copy link" }
    ]
  },
  {
    parentItem: "move",
    label: "Move to",
    items: [
      { value: "projects", label: "Projects" },
      { value: "archive", label: "Archive" },
      { value: "new-folder", label: "New folder…" }
    ]
  }
]

export const MenuSubmenu = Html.component({
  name: "MenuSubmenu",
  model: Schema.Struct({
    open: Schema.Boolean,
    submenu: Schema.NullOr(Schema.String),
    picked: Schema.NullOr(Schema.String)
  }),
  message: MenuSubmenuMessage
}).make({
  init: () => ({ open: false, submenu: null, picked: null }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false, submenu: null }),
    RequestedOpenSubmenu: ($, { submenu }) => $.evolve({ submenu }),
    // A submenu that closes because its sibling opened may report after it.
    RequestedCloseSubmenu: ($, { submenu }) => $.model.submenu === submenu ? $.evolve({ submenu: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) => {
    const reports = {
      Picked: ({ value }: { readonly value: string }) => MenuSubmenuMessage.PickedMenuItem({ value }),
      Highlighted: () => undefined,
      RequestedQuery: () => undefined,
      Settled: () => undefined
    }
    return h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        key: "root",
        props: { open: model.open, items, align: "start", sideOffset: 6 },
        onEmit: {
          ...reports,
          RequestedOpen: () => MenuSubmenuMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuSubmenuMessage.RequestedCloseMenu()
        },
        view: (menu) =>
          h.div.children(
            menu.trigger({ element: h.button }).children("File", menu.chevron(h.span)),
            menu.positioner(h.div).children(
              menu.popup(h.div).children(
                menu.item({ element: h.div, value: "open" }).children("Open"),
                menu.separator(h.div),
                submenus.map(({ items, label, parentItem }) =>
                  Menu(h, {
                    key: parentItem,
                    props: { open: model.submenu === parentItem, items, parentItem, sideOffset: 2, alignOffset: -5 },
                    onEmit: {
                      ...reports,
                      RequestedOpen: () => MenuSubmenuMessage.RequestedOpenSubmenu({ submenu: parentItem }),
                      RequestedClose: () => MenuSubmenuMessage.RequestedCloseSubmenu({ submenu: parentItem })
                    },
                    view: (submenu) =>
                      h.div.children(
                        menu.item({ element: submenu.submenuTrigger(h.div), value: parentItem })
                          .children(label),
                        submenu.positioner(h.div).children(
                          submenu.popup(h.div).children(
                            items.map((item) =>
                              submenu.item({ element: h.div, value: item.value }).children(item.label)
                            )
                          )
                        )
                      )
                  })
                ),
                menu.separator(h.div),
                menu.item({ element: h.div.attr("data-variant", "destructive"), value: "delete" })
                  .children("Delete")
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Nothing picked yet" : `Picked ${model.picked}`)
    )
  }
})
