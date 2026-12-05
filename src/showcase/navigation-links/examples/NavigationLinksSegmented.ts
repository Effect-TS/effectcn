import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NavigationLinks } from "#ui/navigation-links"

const NavigationLinksSegmentedMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#code", label: "Code" },
  { path: "#issues", label: "Issues" },
  { path: "#pull-requests", label: "Pull requests" },
  { path: "#insights", label: "Insights", disabled: true },
  { path: "#settings", label: "Settings" }
]

export const NavigationLinksSegmented = Html.component({
  name: "NavigationLinksSegmented",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksSegmentedMessage
}).make({
  init: () => ({ path: "#issues" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      props: { variant: "segmented" },
      view: (navigationLinks) =>
        navigationLinks.root(h.nav).attr("aria-label", "Repository").children(
          navigationLinks.list(h.ul).children(
            pages.map((page) =>
              navigationLinks.item(h.li.key(page.path)).children(
                navigationLinks.link({
                  element: h.a.attrs({ href: page.path, "aria-disabled": page.disabled === true ? "true" : undefined }),
                  active: page.path === model.path
                })
                  .on(
                    "click",
                    () => page.disabled === true ? undefined : NavigationLinksSegmentedMessage.ClickedLink({ path: page.path }),
                    { preventDefault: "always" }
                  )
                  .children(page.label)
              )
            )
          )
        )
    })
})
