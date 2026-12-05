import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Form } from "@effect/ui-kit"
import { Redacted, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Field } from "#ui/field"
import { OTPField } from "#ui/otp-field"

const OTPFieldFormMessage = UiSchema.TaggedEnum({
  UpdatedOTPField: { value: Schema.Redacted(Schema.String) },
  SubmittedForm: {}
})

const expected = "123456"

export const OTPFieldForm = Html.component({
  name: "OTPFieldForm",
  model: Schema.Struct({
    code: Schema.Redacted(Schema.String),
    status: Schema.Literals(["editing", "wrong", "verified"])
  }),
  message: OTPFieldFormMessage
}).make({
  init: () => ({ code: Redacted.make(""), status: "editing" }),
  update: {
    UpdatedOTPField: (_, { value }) => ({ code: value, status: "editing" }),
    SubmittedForm: ($) =>
      $.evolve({ status: Redacted.value($.model.code) === expected ? "verified" : "wrong" })
  },
  view: (h, model) =>
    Form(h, {
      onEmit: () => OTPFieldFormMessage.SubmittedForm(),
      view: (form) =>
        form.root(h.form.class("flex flex-col items-center gap-3.5")).children(
          Field(h, {
            props: { invalid: model.status === "wrong", described: true },
            view: (field) =>
              field.root(h.div.class("flex flex-col items-center gap-2")).children(
                field.legend(h.div).children("Enter the code we sent to ada@example.com"),
                // `autoSubmit` submits the form once the stored code is complete.
                OTPField(h, {
                  props: {
                    value: model.code,
                    length: 6,
                    name: "code",
                    required: true,
                    autoSubmit: true,
                    disabled: field.disabled
                  },
                  onEmit: {
                    Updated: ({ value }) => OTPFieldFormMessage.UpdatedOTPField({ value }),
                    Completed: () => undefined,
                    Rejected: () => undefined
                  },
                  view: (otpField) =>
                    otpField.root(field.group(h.div)).children(
                      Array.from({ length: otpField.length }, (_, index) =>
                        otpField.input({ element: field.member(h.input), index }))
                    )
                }),
                field.description(h.p).children(
                  model.status === "verified" ? "Verified. Welcome back." : "The code in this demo is 123456."
                ),
                field.error(h.div)?.children(
                  "That code doesn't match. Try again."
                )
              )
          }),
          h.button.class(buttonVariants({ size: "sm" })).attr("type", "submit").children("Verify")
        )
    })
})
