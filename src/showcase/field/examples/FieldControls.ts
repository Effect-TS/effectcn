import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { inputVariants } from "#ui/input"

const roles = ["Viewer", "Editor", "Owner"] as const

const FieldControlsMessage = UiSchema.TaggedEnum({
  UpdatedBio: { value: Schema.String },
  ChoseRole: { value: Schema.String }
})

const limit = 120

export const FieldControls = Html.component({
  name: "FieldControls",
  model: Schema.Struct({ bio: Schema.String, role: Schema.String }),
  message: FieldControlsMessage
}).make({
  init: () => ({ bio: "", role: "Editor" }),
  update: {
    UpdatedBio: ($, { value }) => $.evolve({ bio: value }),
    ChoseRole: ($, { value }) => $.evolve({ role: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        key: "bio",
        props: { described: true, invalid: model.bio.length > limit, filled: model.bio !== "" },
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children("Bio"),
            field.control(h.textarea.class(inputVariants({ class: "h-auto min-h-19 resize-y py-2" })))
              .attrs({ name: "bio", rows: "3", placeholder: "A sentence about you" })
              .value(model.bio)
              .on("input", ({ value }) => FieldControlsMessage.UpdatedBio({ value })),
            field.description(h.p).children(
              `${model.bio.length} of ${limit} characters`
            ),
            field.error(h.div)?.children(
              `Remove ${model.bio.length - limit} characters`
            )
          )
      }),
      Field(h, {
        key: "role",
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children("Role"),
            field.control(h.select.class(inputVariants()))
              .attr("name", "role")
              .value(model.role)
              .on("change", ({ value }) => FieldControlsMessage.ChoseRole({ value }))
              .children(roles.map((role) => h.option.attr("value", role).children(role)))
          )
      })
    )
})
