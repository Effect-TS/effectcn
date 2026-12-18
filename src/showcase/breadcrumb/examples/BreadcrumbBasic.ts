import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "#ui/breadcrumb"

const BreadcrumbBasicMessage = UiSchema.TaggedEnum({ ClickedCrumb: { depth: Schema.Number } })

const trail = [
  { href: "#home", label: "Home" },
  { href: "#docs", label: "Docs" },
  { href: "#components", label: "Components" },
  { href: "#breadcrumb", label: "Breadcrumb" }
]

export const BreadcrumbBasic = Html.component({
  name: "BreadcrumbBasic",
  model: Schema.Struct({ depth: Schema.Number }),
  message: BreadcrumbBasicMessage
}).make({
  init: () => ({ depth: trail.length - 1 }),
  update: {
    ClickedCrumb: ($, { depth }) => $.evolve({ depth })
  },
  view: (h, model) => {
    const levels = trail.slice(0, model.depth + 1)
    return h.div.class("flex flex-col items-center gap-4").children(
      Breadcrumb(h).children(
        BreadcrumbList(h).children(
          levels.flatMap((level, depth) =>
            depth === model.depth
              ? [BreadcrumbItem(h).key(level.href).children(BreadcrumbPage(h).children(level.label))]
              : [
                BreadcrumbItem(h).key(level.href).children(
                  BreadcrumbLink(h, { href: level.href })
                    .on("click", BreadcrumbBasicMessage.ClickedCrumb({ depth }), { preventDefault: "always" })
                    .children(level.label)
                ),
                BreadcrumbSeparator(h).key(`${level.href}-separator`)
              ]
          )
        )
      ),
      model.depth < trail.length - 1
        ? h.button
          .attr("type", "button")
          .class("text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground")
          .on("click", BreadcrumbBasicMessage.ClickedCrumb({ depth: trail.length - 1 }))
          .children("Back to Breadcrumb")
        : h.p.class("text-xs text-muted-foreground").children("Click a level to go up")
    )
  }
})
