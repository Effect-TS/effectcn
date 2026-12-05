import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationMenu } from "#ui/navigation-menu"

const NavigationMenuWithArrowMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const menus = [
  {
    value: "learn",
    label: "Learn",
    links: [
      { href: "#tutorial", title: "Tutorial", text: "Build a small app in an hour." },
      { href: "#concepts", title: "Concepts", text: "How the pieces fit together." }
    ]
  },
  {
    value: "company",
    label: "Company",
    links: [
      { href: "#about", title: "About", text: "Who we are." },
      { href: "#careers", title: "Careers", text: "Four open roles." },
      { href: "#press", title: "Press", text: "Logos and contacts." }
    ]
  }
]

export const NavigationMenuWithArrow = Html.component({
  name: "NavigationMenuWithArrow",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuWithArrowMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 10 },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuWithArrowMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuWithArrowMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = menus.find((menu) => menu.value === navigationMenu.value)
        return navigationMenu.root(h.nav.attr("aria-label", "Site")).children(
          navigationMenu.list(h.ul).children(
            menus.map((menu) =>
              navigationMenu.item(h.li.key(menu.value)).children(
                navigationMenu.trigger({ element: h.button, value: menu.value }).children(
                  menu.label,
                  navigationMenu.chevron(h.span)
                )
              )
            )
          ),
          navigationMenu.portal(h.div)?.children(
            navigationMenu.positioner(h.div).children(
              navigationMenu.popup(h.div).children(
                navigationMenu.arrow(h.div),
                navigationMenu.viewport(h.div).children(
                  open === undefined ? undefined : h.div.class("flex w-56 flex-col gap-1 p-2").children(
                    open.links.map((link) =>
                      navigationMenu.panelLink({ element: h.a.attr("href", link.href), closeOnClick: true }).key(link.href).children(
                        h.span.children(link.title),
                        h.p.children(link.text)
                      )
                    )
                  )
                )
              )
            )
          )
        )
      }
    })
})
