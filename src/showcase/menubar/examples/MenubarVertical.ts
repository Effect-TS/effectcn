import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"
import { Menubar } from "#ui/menubar"

const MenubarVerticalMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

const menus = [
  {
    name: "Projects",
    items: [
      { value: "all-projects", label: "All projects" },
      { value: "new-project", label: "New project…" },
      { value: "archived", label: "Archived" }
    ]
  },
  {
    name: "Team",
    items: [
      { value: "members", label: "Members" },
      { value: "invite", label: "Invite people…" }
    ]
  },
  {
    name: "Settings",
    items: [
      { value: "general", label: "General" },
      { value: "billing", label: "Billing" },
      { value: "api-keys", label: "API keys" }
    ]
  }
]

export const MenubarVertical = Html.component({
  name: "MenubarVertical",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), picked: Schema.NullOr(Schema.String) }),
  message: MenubarVerticalMessage
}).make({
  init: () => ({ open: null, picked: null }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu }),
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        props: { orientation: "vertical" },
        view: (menubar) =>
          menubar.root(h.div.attr("aria-label", "Workspace")).children(
            menus.map(({ items, name }) =>
              Menu(h, {
                key: name,
                props: { variant: "menubar", open: model.open === name, items, sideOffset: 8 },
                onEmit: {
                  RequestedOpen: () => MenubarVerticalMessage.RequestedOpenMenu({ menu: name }),
                  RequestedClose: () => MenubarVerticalMessage.RequestedCloseMenu({ menu: name }),
                  Picked: ({ value }) => MenubarVerticalMessage.PickedMenuItem({ value }),
                  Highlighted: () => undefined,
                  RequestedQuery: () => undefined,
                  Settled: () => undefined
                },
                view: (menu) =>
                  h.div.children(
                    menu.trigger({ element: h.button }).children(name),
                    menu.positioner(h.div).children(
                      menu.popup(h.div).children(
                        items.map(({ label, value }) =>
                          menu.item({ element: h.div, value }).children(label)
                        )
                      )
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "ArrowDown and ArrowUp move between the menus" : `Picked ${model.picked}`)
    )
})
