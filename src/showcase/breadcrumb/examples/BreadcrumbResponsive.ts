import { Html } from "effect/ui/html"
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

export const BreadcrumbResponsive = Html.component({
  name: "BreadcrumbResponsive",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("w-full max-w-md rounded-lg border p-3").children(
      Breadcrumb(h).children(
        BreadcrumbList(h, { class: "flex-nowrap" }).children(
          BreadcrumbItem(h).children(BreadcrumbLink(h, { href: "#home" }).children("Home")),
          BreadcrumbSeparator(h),
          BreadcrumbItem(h, { class: "sm:hidden" }).children(BreadcrumbEllipsis(h)),
          BreadcrumbSeparator(h, { class: "sm:hidden" }),
          BreadcrumbItem(h, { class: "hidden sm:inline-flex" }).children(
            BreadcrumbLink(h, { href: "#research", class: "max-w-28" }).attr("title", "Customer research and interviews").children(
              h.span.class("truncate").children("Customer research and interviews")
            )
          ),
          BreadcrumbSeparator(h, { class: "hidden sm:inline-flex" }),
          BreadcrumbItem(h, { class: "min-w-0" }).children(
            BreadcrumbPage(h, { class: "max-w-full" }).attr("title", "Interview notes with the onboarding team, round two").children(
              h.span.class("truncate").children("Interview notes with the onboarding team, round two")
            )
          )
        )
      )
    )
})
