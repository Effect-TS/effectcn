import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Drawer } from "#ui/drawer"

const Filters = Schema.Struct({ query: Schema.String, assignee: Schema.String })

const DrawerFormMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
  UpdatedQuery: { value: Schema.String },
  UpdatedAssignee: { value: Schema.String },
  SubmittedFilters: {},
  ClickedClear: {}
})

const empty = { query: "", assignee: "" }

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const DrawerForm = Html.component({
  name: "DrawerForm",
  model: Schema.Struct({ open: Schema.Boolean, applied: Filters, draft: Filters }),
  message: DrawerFormMessage
}).make({
  init: () => ({ open: false, applied: empty, draft: empty }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true, draft: $.model.applied }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false }),
    UpdatedQuery: ($, { value }) => $.evolve({ draft: { ...$.model.draft, query: value } }),
    UpdatedAssignee: ($, { value }) => $.evolve({ draft: { ...$.model.draft, assignee: value } }),
    SubmittedFilters: ($) => $.evolve({ open: false, applied: $.model.draft }),
    ClickedClear: ($) => $.evolve({ draft: empty })
  },
  view: (h, model) => {
    const count = Object.values(model.applied).filter((value) => value !== "").length
    return Drawer(h, {
      props: { open: model.open, swipeDirection: "right" },
      onEmit: {
        RequestedOpen: () => DrawerFormMessage.RequestedOpenDrawer(),
        RequestedClose: () => DrawerFormMessage.RequestedCloseDrawer(),
        Settled: () => undefined,
        Snapped: () => undefined
      },
      view: (drawer) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Filters"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(count === 0 ? "No filters applied" : `${count} filters applied`),
          drawer.portal(h.div)?.children(
            drawer.backdrop(h.div),
            drawer.viewport(h.div).children(
              drawer.popup(h.div).children(
                h.form.class("flex min-h-0 flex-1 flex-col").on("submit", DrawerFormMessage.SubmittedFilters()).children(
                  drawer.column(h.div).children(
                    drawer.header(h.div).children(
                      drawer.title(h.h2).children("Filter issues"),
                      drawer.description(h.p).children(
                        "Narrow the list down. Swipe right or press Escape to close without applying."
                      )
                    ),
                    h.label.class(labelClass).children(
                      "Title contains",
                      h.input.class(inputClass).attr("placeholder", "login")
                        .value(model.draft.query)
                        .on("input", ({ value }) => DrawerFormMessage.UpdatedQuery({ value }))
                    ),
                    h.label.class(labelClass).children(
                      "Assignee",
                      h.input.class(inputClass).attr("placeholder", "ada")
                        .value(model.draft.assignee)
                        .on("input", ({ value }) => DrawerFormMessage.UpdatedAssignee({ value }))
                    ),
                    drawer.footer(h.div).children(
                      h.button.class(buttonVariants({ variant: "ghost" })).attrs({ type: "button" })
                        .on("click", DrawerFormMessage.ClickedClear())
                        .children("Clear"),
                      h.button.class(buttonVariants()).attr("type", "submit").children("Apply filters")
                    )
                  )
                )
              )
            )
          )
        )
    })
  }
})
