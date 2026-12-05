import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationMenu } from "#ui/navigation-menu"

const NavigationMenuVerticalMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const sections = [
  {
    value: "projects",
    label: "Projects",
    links: [
      { href: "#website", title: "Website redesign", text: "Due in two weeks." },
      { href: "#mobile", title: "Mobile app", text: "In review." },
      { href: "#api", title: "Public API", text: "Planning." }
    ]
  },
  {
    value: "team",
    label: "Team",
    links: [
      { href: "#members", title: "Members", text: "Eight people." },
      { href: "#roles", title: "Roles", text: "Who can do what." }
    ]
  }
]

export const NavigationMenuVertical = Html.component({
  name: "NavigationMenuVertical",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuVerticalMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, orientation: "vertical", side: "right", align: "start", sideOffset: 8 },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuVerticalMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuVerticalMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = sections.find((section) => section.value === navigationMenu.value)
        return navigationMenu.root(h.nav.class("w-48").attr("aria-label", "Workspace")).children(
          navigationMenu.list(h.ul).children(
            navigationMenu.item(h.li.key("home")).children(
              navigationMenu.link({ element: h.a.attr("href", "#home"), active: true, closeOnClick: true }).children("Home")
            ),
            sections.map((section) =>
              navigationMenu.item(h.li.key(section.value)).children(
                navigationMenu.trigger({ element: h.button, value: section.value }).children(
                  section.label,
                  navigationMenu.chevron(h.span)
                )
              )
            )
          ),
          navigationMenu.portal(h.div)?.children(
            navigationMenu.positioner(h.div).children(
              navigationMenu.popup(h.div).children(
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
