import { UiSchema, Validation } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { fieldValidationProps } from "@effect/ui-kit"
import { Equal, Option, Redacted, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Field } from "#ui/field"
import { Form } from "#ui/form"
import { Input } from "#ui/input"

const Secret = Schema.Redacted(Schema.String)

const PasswordValidation = Validation.make({
  password: {
    value: Secret,
    required: "Choose a password",
    rules: [
      [(password) => Redacted.value(password).length >= 8, "At least 8 characters"],
      [(password) => /[A-Z]/.test(Redacted.value(password)), "An upper-case letter"],
      [(password) => /\d/.test(Redacted.value(password)), "A digit"]
    ]
  },
  // A rule also gets every value, so it can compare two fields.
  confirm: {
    value: Secret,
    required: "Type the password again",
    rules: [[(confirm, values) => Equal.equals(confirm, values.password), "The passwords don't match"]]
  }
}, { mode: "onChange" })

const FieldName = Schema.Literals(["password", "confirm"])

const FormChecklistMessage = UiSchema.TaggedEnum({
  UpdatedSecret: { name: FieldName, value: Secret },
  SubmittedForm: {}
})

export const FormChecklist = Html.component({
  name: "FormChecklist",
  model: Schema.Struct({ form: PasswordValidation.State, changed: Schema.Boolean }),
  message: FormChecklistMessage
}).make({
  init: () => ({
    form: PasswordValidation.init({ password: Redacted.make(""), confirm: Redacted.make("") }),
    changed: false
  }),
  update: {
    UpdatedSecret: ($, { name, value }) =>
      $.evolve({ form: (form) => PasswordValidation.change(form, name, value), changed: false }),
    SubmittedForm: ($) => {
      const form = PasswordValidation.submit($.model.form)
      return { form, changed: Option.isSome(PasswordValidation.validate(form).value) }
    }
  },
  view: (h, model) => {
    const { fields } = PasswordValidation.validate(model.form)
    return Form(h, {
      onEmit: () => FormChecklistMessage.SubmittedForm(),
      view: (form) =>
        form.root(h.form).children(
          Field(h, {
            key: "password",
            props: { ...fieldValidationProps(fields.password), described: true },
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children("New password"),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: Redacted.value(fields.password.value) },
                  onUpdate: ({ value }) =>
                    FormChecklistMessage.UpdatedSecret({ name: "password", value: Redacted.make(value) })
                }).attrs({ type: "password", autocomplete: "new-password" }),
                // The checklist ignores the mode, so it shows from the first render.
                field.description(h.ul.class("m-0 flex list-none flex-col gap-1 p-0 text-xs text-muted-foreground")).children(
                  PasswordValidation.checklist(model.form, "password").map(({ message, met }) =>
                    h.li
                      .class(
                        "flex items-center gap-2 before:size-1.5 before:rounded-full before:bg-input data-[met]:text-success data-[met]:before:bg-success"
                      )
                      .attr("data-met", met ? "" : undefined)
                      .children(message)
                  )
                ),
                field.error(h.div)?.children(
                  fields.password._tag === "Invalid" && fields.password.empty ? fields.password.errors[0] : null
                )
              )
          }),
          Field(h, {
            key: "confirm",
            props: fieldValidationProps(fields.confirm),
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children("Confirm password"),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: Redacted.value(fields.confirm.value) },
                  onUpdate: ({ value }) =>
                    FormChecklistMessage.UpdatedSecret({ name: "confirm", value: Redacted.make(value) })
                }).attrs({ type: "password", autocomplete: "new-password" }),
                field.error(h.div)?.children(
                  fields.confirm._tag === "Invalid" ? fields.confirm.errors[0] : null
                )
              )
          }),
          form.actions(h.div).children(
            h.button.class(buttonVariants()).attr("type", "submit").children("Change password"),
            model.changed
              ? form.status(h.span).children("Password changed")
              : null
          )
        )
    })
  }
})
