import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { Input } from "#ui/input"

const FieldBasicMessage = UiSchema.TaggedEnum({ UpdatedName: { value: Schema.String } })

export const FieldBasic = Html.component({
  name: "FieldBasic",
  model: Schema.Struct({ name: Schema.String }),
  message: FieldBasicMessage
}).make({
  init: () => ({ name: "" }),
  update: {
    UpdatedName: ($, { value }) => $.evolve({ name: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { described: true, filled: model.name !== "" },
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children("Display name"),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.name },
              onUpdate: ({ value }) => FieldBasicMessage.UpdatedName({ value })
            }).attrs({ name: "name", placeholder: "Ada Lovelace" }),
            field.description(h.p).children(
              "Shown next to your comments and commits."
            )
          )
      })
    )
})
