import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationMenu } from "#ui/navigation-menu"

const NavigationMenuCurrentPageMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {},
  ClickedLink: { path: Schema.String }
})

const guides = [
  { path: "#install", title: "Install", text: "Add the package and run it." },
  { path: "#configure", title: "Configure", text: "Pick a theme and a font." },
  { path: "#deploy", title: "Deploy", text: "Ship it to production." }
]

export const NavigationMenuCurrentPage = Html.component({
  name: "NavigationMenuCurrentPage",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), path: Schema.String }),
  message: NavigationMenuCurrentPageMessage
}).make({
  init: () => ({ open: null, path: "#configure" }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null }),
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuCurrentPageMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuCurrentPageMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) =>
        navigationMenu.root(h.nav.attr("aria-label", "Docs")).children(
          navigationMenu.list(h.ul).children(
            navigationMenu.item(h.li.key("guides")).children(
              navigationMenu.trigger({ element: h.button.class(guides.some((guide) => guide.path === model.path) ? "text-foreground" : undefined), value: "guides" }).children("Guides", navigationMenu.chevron(h.span))
            ),
            navigationMenu.item(h.li.key("reference")).children(
              navigationMenu.link({ element: h.a.attr("href", "#reference"), active: model.path === "#reference", closeOnClick: true })
                .on("click", NavigationMenuCurrentPageMessage.ClickedLink({ path: "#reference" }), { preventDefault: "always" })
                .children("Reference")
            )
          ),
          navigationMenu.portal(h.div)?.children(
            navigationMenu.positioner(h.div).children(
              navigationMenu.popup(h.div).children(
                navigationMenu.viewport(h.div).children(
                  navigationMenu.value === "guides" && h.div.class("flex w-60 flex-col gap-1 p-2").children(
                    guides.map((guide) =>
                      navigationMenu.panelLink({ element: h.a.attr("href", guide.path), active: guide.path === model.path, closeOnClick: true })
                        .key(guide.path)
                        .on("click", NavigationMenuCurrentPageMessage.ClickedLink({ path: guide.path }), { preventDefault: "always" })
                        .children(h.span.children(guide.title), h.p.children(guide.text))
                    )
                  )
                )
              )
            )
          )
        )
    })
})
