import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Menu } from "#ui/menu"

const MenuOpenOnHoverMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {}
})

const resources = [
  { value: "docs", label: "Documentation", href: "https://effect.website/docs" },
  { value: "github", label: "GitHub", href: "https://github.com/Effect-TS/ui" },
  { value: "discord", label: "Discord", href: "https://discord.gg/effect-ts" }
]

export const MenuOpenOnHover = Html.component({
  name: "MenuOpenOnHover",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: MenuOpenOnHoverMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Menu(h, {
      props: { open: model.open, items: resources, variant: "ghost", openOnHover: true, delay: 80, closeDelay: 120, sideOffset: 6 },
      onEmit: {
        RequestedOpen: () => MenuOpenOnHoverMessage.RequestedOpenMenu(),
        RequestedClose: () => MenuOpenOnHoverMessage.RequestedCloseMenu(),
        Picked: () => undefined,
        Highlighted: () => undefined,
        RequestedQuery: () => undefined,
        Settled: () => undefined
      },
      view: (menu) =>
        h.div.children(
          menu.trigger({ element: h.button }).children("Resources", menu.chevron(h.span)),
          menu.positioner(h.div).children(
            menu.popup(h.div).children(
              resources.map(({ href, label, value }) =>
                menu.linkItem({ element: h.a.attr("href", href), value, closeOnClick: true })
                  .attrs({ target: "_blank", rel: "noreferrer" })
                  .children(label, menu.shortcut(h.span).children("↗"))
              )
            )
          )
        )
    })
})
