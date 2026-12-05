import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationMenu } from "#ui/navigation-menu"

const NavigationMenuHeaderMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const panels = {
  products: {
    label: "Products",
    class: "grid w-[440px] grid-cols-2 gap-1 p-2",
    links: [
      { href: "#analytics", title: "Analytics", text: "Dashboards for every team." },
      { href: "#automations", title: "Automations", text: "Workflows that run on their own." },
      { href: "#reports", title: "Reports", text: "Scheduled exports to your inbox." },
      { href: "#integrations", title: "Integrations", text: "Connect the tools you use." }
    ]
  },
  resources: {
    label: "Resources",
    class: "flex w-[260px] flex-col gap-1 p-2",
    links: [
      { href: "#guides", title: "Guides", text: "Step by step, from setup to scale." },
      { href: "#changelog", title: "Changelog", text: "What shipped this month." },
      { href: "#community", title: "Community", text: "Questions and answers." }
    ]
  }
} as const

type PanelName = keyof typeof panels

export const NavigationMenuHeader = Html.component({
  name: "NavigationMenuHeader",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuHeaderMessage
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
        RequestedOpen: ({ value }) => NavigationMenuHeaderMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuHeaderMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const panel = (name: PanelName) =>
          h.div.class(panels[name].class).children(
            panels[name].links.map((link) =>
              navigationMenu.panelLink({ element: h.a.attr("href", link.href), closeOnClick: true }).key(link.href).children(
                h.span.children(link.title),
                h.p.children(link.text)
              )
            )
          )
        return navigationMenu.root(h.nav.attr("aria-label", "Main")).children(
          navigationMenu.list(h.ul).children(
            (Object.keys(panels) as Array<PanelName>).map((name) =>
              navigationMenu.item(h.li.key(name)).children(
                navigationMenu.trigger({ element: h.button, value: name }).children(
                  panels[name].label,
                  navigationMenu.chevron(h.span)
                )
              )
            ),
            navigationMenu.item(h.li.key("pricing")).children(
              navigationMenu.link({ element: h.a.attr("href", "#pricing"), closeOnClick: true }).children("Pricing")
            )
          ),
          navigationMenu.portal(h.div)?.children(
            navigationMenu.positioner(h.div).children(
              navigationMenu.popup(h.div).children(
                navigationMenu.viewport(h.div).children(
                  navigationMenu.value === "products" || navigationMenu.value === "resources"
                    ? panel(navigationMenu.value)
                    : undefined
                )
              )
            )
          )
        )
      }
    })
})
