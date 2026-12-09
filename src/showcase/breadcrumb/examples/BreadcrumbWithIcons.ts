import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "#ui/breadcrumb"

export const BreadcrumbWithIcons = Html.component({
  name: "BreadcrumbWithIcons",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", d))
    const folder = "M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"

    return Breadcrumb(h).children(
      BreadcrumbList(h).children(
        BreadcrumbItem(h).children(
          BreadcrumbLink(h, { href: "#home" }).attr("aria-label", "Home").children(
            icon("M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5")
          )
        ),
        BreadcrumbSeparator(h),
        BreadcrumbItem(h).children(BreadcrumbLink(h, { href: "#workspace" }).children(icon(folder), "Workspace")),
        BreadcrumbSeparator(h),
        BreadcrumbItem(h).children(BreadcrumbLink(h, { href: "#marketing" }).children(icon(folder), "Marketing")),
        BreadcrumbSeparator(h),
        BreadcrumbItem(h).children(
          BreadcrumbPage(h).children(icon("M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6"), "Launch plan.md")
        )
      )
    )
  }
})
