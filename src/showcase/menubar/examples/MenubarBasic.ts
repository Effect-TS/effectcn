import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"
import { Menubar } from "#ui/menubar"

const MenubarBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

const menus = [
  {
    name: "File",
    sections: [
      [
        { value: "new-tab", label: "New tab", shortcut: "⌘T" },
        { value: "new-window", label: "New window", shortcut: "⌘N" }
      ],
      [
        { value: "share", label: "Share…" },
        { value: "print", label: "Print…", shortcut: "⌘P" }
      ]
    ]
  },
  {
    name: "Edit",
    sections: [
      [
        { value: "undo", label: "Undo", shortcut: "⌘Z" },
        { value: "redo", label: "Redo", shortcut: "⇧⌘Z" }
      ],
      [
        { value: "cut", label: "Cut", shortcut: "⌘X" },
        { value: "copy", label: "Copy", shortcut: "⌘C" },
        { value: "paste", label: "Paste", shortcut: "⌘V" }
      ]
    ]
  },
  {
    name: "View",
    sections: [
      [
        { value: "reload", label: "Reload", shortcut: "⌘R" },
        { value: "fullscreen", label: "Toggle fullscreen", shortcut: "⌃⌘F" }
      ]
    ]
  }
]

export const MenubarBasic = Html.component({
  name: "MenubarBasic",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), picked: Schema.NullOr(Schema.String) }),
  message: MenubarBasicMessage
}).make({
  init: () => ({ open: null, picked: null }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu }),
    // The menu that closes for another one can report after it has opened.
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        props: {},
        view: (menubar) =>
          menubar.root(h.div.attr("aria-label", "Application")).children(
            menus.map(({ name, sections }) =>
              Menu(h, {
                key: name,
                props: { variant: "menubar", open: model.open === name, items: sections.flat(), sideOffset: 6 },
                onEmit: {
                  RequestedOpen: () => MenubarBasicMessage.RequestedOpenMenu({ menu: name }),
                  RequestedClose: () => MenubarBasicMessage.RequestedCloseMenu({ menu: name }),
                  Picked: ({ value }) => MenubarBasicMessage.PickedMenuItem({ value }),
                  Highlighted: () => undefined,
                  RequestedQuery: () => undefined,
                  Settled: () => undefined
                },
                view: (menu) =>
                  h.div.children(
                    menu.trigger({ element: h.button }).children(name),
                    menu.positioner(h.div).children(
                      menu.popup(h.div).children(
                        sections.flatMap((section, index) => [
                          index === 0 ? undefined : menu.separator(h.div),
                          ...section.map(({ label, shortcut, value }) =>
                            menu.item({ element: h.div, value }).children(label, shortcut === undefined ? undefined : menu.shortcut(h.span).children(shortcut))
                          )
                        ])
                      )
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Nothing picked yet" : `Picked ${model.picked}`)
    )
})
