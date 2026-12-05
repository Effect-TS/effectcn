import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationLinks } from "#ui/navigation-links"

const NavigationLinksBasicMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#overview", label: "Overview" },
  { path: "#customers", label: "Customers" },
  { path: "#products", label: "Products" },
  { path: "#settings", label: "Settings" }
]

export const NavigationLinksBasic = Html.component({
  name: "NavigationLinksBasic",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksBasicMessage
}).make({
  init: () => ({ path: "#overview" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      view: (navigationLinks) =>
        navigationLinks.root(h.nav).attr("aria-label", "Main").children(
          navigationLinks.list(h.ul).children(
            pages.map((page) =>
              navigationLinks.item(h.li.key(page.path)).children(
                navigationLinks.link({ element: h.a.attr("href", page.path), active: page.path === model.path })
                  .on("click", NavigationLinksBasicMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
              )
            )
          )
        )
    })
})
