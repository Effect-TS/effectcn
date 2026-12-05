import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { Fieldset } from "#ui/fieldset"
import { Input } from "#ui/input"

const FieldName = Schema.Literals(["street", "city", "contact", "phone"])

const FieldsetNestedMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: FieldName, value: Schema.String },
  ToggledShipping: { checked: Schema.Boolean },
  ToggledContact: { checked: Schema.Boolean }
})

export const FieldsetNested = Html.component({
  name: "FieldsetNested",
  model: Schema.Struct({
    street: Schema.String,
    city: Schema.String,
    contact: Schema.String,
    phone: Schema.String,
    shipping: Schema.Boolean,
    separateContact: Schema.Boolean
  }),
  message: FieldsetNestedMessage
}).make({
  init: () => ({
    street: "",
    city: "",
    contact: "",
    phone: "",
    shipping: true,
    separateContact: false
  }),
  update: {
    UpdatedField: ($, { name, value }) => $.evolve({ [name]: value }),
    ToggledShipping: ($, { checked }) => $.evolve({ shipping: checked }),
    ToggledContact: ($, { checked }) => $.evolve({ separateContact: checked })
  },
  view: (h, model) => {
    const text = (name: typeof FieldName.Type, label: string) =>
      Field(h, {
        key: name,
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children(label),
            Input(h, {
              element: field.control(h.input),
              props: { value: model[name] },
              onUpdate: ({ value }) => FieldsetNestedMessage.UpdatedField({ name, value })
            }).attr("name", name)
          )
      })
    return h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.label.class("flex items-center gap-2 text-[13px]").children(
        h.input.class("size-3.5 accent-brand").attr("type", "checkbox").checked(model.shipping)
          .on("change", ({ checked }) => FieldsetNestedMessage.ToggledShipping({ checked })),
        "Ship this order"
      ),
      Fieldset(h, {
        key: "shipping",
        props: { disabled: !model.shipping, variant: "card" },
        view: (outerFieldset) =>
          outerFieldset.root(h.fieldset).children(
            outerFieldset.legend(h.div).children("Shipping address"),
            text("street", "Street"),
            text("city", "City"),
            h.label.class("flex items-center gap-2 text-[13px]").children(
              h.input.class("size-3.5 accent-brand").attr("type", "checkbox").checked(model.separateContact)
                .on("change", ({ checked }) => FieldsetNestedMessage.ToggledContact({ checked })),
              "Someone else receives it"
            ),
            // The inner fieldset is disabled while the outer one is, whatever its own prop says.
            Fieldset(h, {
              key: "contact",
              props: { disabled: !model.separateContact },
              view: (innerFieldset) =>
                innerFieldset.root(h.fieldset).children(
                  innerFieldset.legend(h.div).children("Delivery contact"),
                  text("contact", "Name"),
                  text("phone", "Phone")
                )
            })
          )
      })
    )
  }
})
