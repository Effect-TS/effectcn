import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationMenu } from "#ui/navigation-menu"

const NavigationMenuDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const menus = [
  {
    value: "billing",
    label: "Billing",
    disabled: false,
    links: [
      { href: "#invoices", title: "Invoices", text: "Download past invoices." },
      { href: "#plan", title: "Plan", text: "Team, billed yearly." }
    ]
  },
  {
    value: "admin",
    label: "Admin",
    disabled: true,
    links: []
  },
  {
    value: "support",
    label: "Support",
    disabled: false,
    links: [
      { href: "#help", title: "Help center", text: "Answers to common questions." },
      { href: "#contact", title: "Contact us", text: "We reply within a day." }
    ]
  }
]

export const NavigationMenuDisabled = Html.component({
  name: "NavigationMenuDisabled",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuDisabledMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuDisabledMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuDisabledMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = menus.find((menu) => menu.value === navigationMenu.value)
        return navigationMenu.root(h.nav.attr("aria-label", "Account")).children(
          navigationMenu.list(h.ul).children(
            menus.map((menu) =>
              navigationMenu.item(h.li.key(menu.value)).children(
                navigationMenu.trigger({ element: h.button, value: menu.value, disabled: menu.disabled }).children(
                  menu.label,
                  navigationMenu.chevron(h.span)
                )
              )
            )
          ),
          navigationMenu.portal(h.div)?.children(
            navigationMenu.positioner(h.div).children(
              navigationMenu.popup(h.div).children(
                navigationMenu.viewport(h.div).children(
                  open === undefined ? undefined : h.div.class("flex w-60 flex-col gap-1 p-2").children(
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
