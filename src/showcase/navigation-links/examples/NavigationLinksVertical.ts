import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationLinks } from "#ui/navigation-links"

const NavigationLinksVerticalMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const sections = [
  {
    title: "Getting started",
    pages: [
      { path: "#introduction", label: "Introduction" },
      { path: "#installation", label: "Installation" },
      { path: "#theming", label: "Theming" }
    ]
  },
  {
    title: "Components",
    pages: [
      { path: "#button", label: "Button" },
      { path: "#dialog", label: "Dialog" },
      { path: "#menu", label: "Menu" }
    ]
  }
]

export const NavigationLinksVertical = Html.component({
  name: "NavigationLinksVertical",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksVerticalMessage
}).make({
  init: () => ({ path: "#installation" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      props: { orientation: "vertical" },
      view: (navigationLinks) =>
        navigationLinks.root(h.nav.class("w-56")).attr("aria-label", "Documentation").children(
          navigationLinks.list(h.ul).children(
            sections.flatMap((section) => [
              navigationLinks.title(h.li.key(section.title)).children(section.title),
              ...section.pages.map((page) =>
                navigationLinks.item(h.li.key(page.path)).children(
                  navigationLinks.link({ element: h.a.attr("href", page.path), active: page.path === model.path })
                  .on("click", NavigationLinksVerticalMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
                )
              )
            ])
          )
        )
    })
})
