import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "#ui/breadcrumb"

const separators = [
  { key: "slash", mark: "/" },
  { key: "dot", mark: "·" },
  { key: "arrow", mark: "→" }
]

export const BreadcrumbCustomSeparator = Html.component({
  name: "BreadcrumbCustomSeparator",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-4").children(
      separators.map(({ key, mark }) =>
        Breadcrumb(h, { label: `Breadcrumb with ${key}` }).key(key).children(
          BreadcrumbList(h).children(
            BreadcrumbItem(h).children(BreadcrumbLink(h, { href: "#settings" }).children("Settings")),
            BreadcrumbSeparator(h).children(mark),
            BreadcrumbItem(h).children(BreadcrumbLink(h, { href: "#billing" }).children("Billing")),
            BreadcrumbSeparator(h).children(mark),
            BreadcrumbItem(h).children(BreadcrumbPage(h).children("Invoices"))
          )
        )
      )
    )
})
