import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Select } from "#ui/select"

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" }
]

const SelectFormMessage = UiSchema.TaggedEnum({
  RequestedOpenPriority: {},
  RequestedClosePriority: {},
  PickedPriority: { priority: Schema.NullOr(Schema.String) },
  SubmittedForm: { priority: Schema.String }
})

export const SelectForm = Html.component({
  name: "SelectForm",
  model: Schema.Struct({
    open: Schema.Boolean,
    priority: Schema.NullOr(Schema.String),
    submitted: Schema.NullOr(Schema.String)
  }),
  message: SelectFormMessage
}).make({
  init: () => ({ open: false, priority: null, submitted: null }),
  update: {
    RequestedOpenPriority: ($) => $.evolve({ open: true }),
    RequestedClosePriority: ($) => $.evolve({ open: false }),
    PickedPriority: ($, { priority }) => $.evolve({ priority }),
    SubmittedForm: ($, { priority }) => $.evolve({ submitted: priority })
  },
  view: (h, model) =>
    h.form
      .class("flex w-full max-w-90 flex-col gap-3.5")
      .on("submit", ({ fields }) => SelectFormMessage.SubmittedForm({ priority: fields.priority ?? "" }))
      .children(
        // `name` and `required` add a hidden input next to the trigger, so the form validates and submits it.
        Select(h, {
          props: {
            open: model.open,
            value: model.priority,
            items: priorities,
            placeholder: "Choose a priority",
            name: "priority",
            required: true
          },
          onEmit: {
            RequestedOpen: () => SelectFormMessage.RequestedOpenPriority(),
            RequestedClose: () => SelectFormMessage.RequestedClosePriority(),
            Picked: ({ value }) =>
              SelectFormMessage.PickedPriority({ priority: typeof value === "string" ? value : null }),
            Settled: () => undefined
          },
          view: (select) =>
            h.div.class("flex flex-col").children(
              select.label(h.div).children("Priority"),
              select.trigger(h.button.class("w-full")).children(
                select.value(h.span),
                select.icon(h.span)
              ),
              h.p.class("mt-1.5 text-xs text-muted-foreground").children("Urgent issues page the on-call engineer."),
              select.positioner(h.div).children(
                select.popup(h.div).children(
                  priorities.map(({ label, value }) =>
                    select.item({ element: h.div, value }).children(
                      select.itemText(h.div).children(label),
                      select.itemIndicator({ element: h.span, value })
                    )
                  )
                )
              )
            )
        }),
        h.div.class("flex flex-wrap items-center gap-2.5").children(
          Button(h, { props: { type: "submit" } }).children("Create issue"),
          h.p.class("text-xs text-muted-foreground tabular-nums").children(
            model.submitted === null ? "Nothing submitted yet" : `Submitted priority=${model.submitted}`
          )
        )
      )
})
