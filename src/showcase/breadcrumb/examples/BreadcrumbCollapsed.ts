import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Menu } from "effect/ui/kit"
import { Schema } from "effect"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "#ui/breadcrumb"
import { MenuItem, MenuPopup, MenuPositioner, MenuTrigger } from "#ui/menu"

const BreadcrumbCollapsedMessage = UiSchema.TaggedEnum({
  RequestedOpenHiddenLevels: {},
  RequestedCloseHiddenLevels: {},
  PickedHiddenLevel: { value: Schema.String },
  ClickedCrumb: { label: Schema.String }
})

const hidden = [
  { value: "documents", label: "Documents" },
  { value: "projects", label: "Projects" },
  { value: "2026", label: "2026" }
]

export const BreadcrumbCollapsed = Html.component({
  name: "BreadcrumbCollapsed",
  model: Schema.Struct({ open: Schema.Boolean, visited: Schema.NullOr(Schema.String) }),
  message: BreadcrumbCollapsedMessage
}).make({
  init: () => ({ open: false, visited: null }),
  update: {
    RequestedOpenHiddenLevels: ($) => $.evolve({ open: true }),
    RequestedCloseHiddenLevels: ($) => $.evolve({ open: false }),
    PickedHiddenLevel: ($, { value }) => $.evolve({ visited: hidden.find((level) => level.value === value)?.label ?? value }),
    ClickedCrumb: ($, { label }) => $.evolve({ visited: label })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Breadcrumb(h).children(
        BreadcrumbList(h).children(
          BreadcrumbItem(h).children(
            BreadcrumbLink(h, { href: "#home" })
              .on("click", BreadcrumbCollapsedMessage.ClickedCrumb({ label: "Home" }), { preventDefault: "always" })
              .children("Home")
          ),
          BreadcrumbSeparator(h),
          BreadcrumbItem(h).children(
            Menu(h, {
              props: { open: model.open, items: hidden, align: "start", sideOffset: 4 },
              onEmit: {
                RequestedOpen: () => BreadcrumbCollapsedMessage.RequestedOpenHiddenLevels(),
                RequestedClose: () => BreadcrumbCollapsedMessage.RequestedCloseHiddenLevels(),
                Picked: ({ value }) => BreadcrumbCollapsedMessage.PickedHiddenLevel({ value }),
                Highlighted: () => undefined,
                RequestedQuery: () => undefined,
                Settled: () => undefined
              },
              view: (menu) =>
                h.div.children(
                  MenuTrigger(h, menu, { variant: "ghost", size: "icon-sm", class: "size-6 text-muted-foreground" })
                    .attr("aria-label", "Show hidden levels")
                    .children(BreadcrumbEllipsis(h)),
                  MenuPositioner(h, menu).children(
                    MenuPopup(h, menu, { class: "min-w-36" }).children(
                      hidden.map(({ label, value }) => MenuItem(h, menu, { value }).children(label))
                    )
                  )
                )
            })
          ),
          BreadcrumbSeparator(h),
          BreadcrumbItem(h).children(
            BreadcrumbLink(h, { href: "#design" })
              .on("click", BreadcrumbCollapsedMessage.ClickedCrumb({ label: "Design" }), { preventDefault: "always" })
              .children("Design")
          ),
          BreadcrumbSeparator(h),
          BreadcrumbItem(h).children(BreadcrumbPage(h).children("Brief.pdf"))
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(model.visited === null ? "Open the dots for the hidden levels" : `Went to ${model.visited}`)
    )
})
