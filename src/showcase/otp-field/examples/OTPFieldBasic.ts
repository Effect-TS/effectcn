import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Redacted, Schema } from "effect"
import { OTPField } from "#ui/otp-field"

const OTPFieldBasicMessage = UiSchema.TaggedEnum({
  UpdatedOTPField: { value: Schema.Redacted(Schema.String) },
  CompletedOTPField: {}
})

export const OTPFieldBasic = Html.component({
  name: "OTPFieldBasic",
  model: Schema.Struct({ code: Schema.Redacted(Schema.String), completed: Schema.Boolean }),
  message: OTPFieldBasicMessage
}).make({
  init: () => ({ code: Redacted.make(""), completed: false }),
  update: {
    UpdatedOTPField: (_, { value }) => ({ code: value, completed: false }),
    CompletedOTPField: ($) => $.evolve({ completed: true })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      // The code is a Redacted<string>, so it stays out of the message log.
      OTPField(h, {
        props: { value: model.code, length: 6, name: "code" },
        onEmit: {
          Updated: ({ value }) => OTPFieldBasicMessage.UpdatedOTPField({ value }),
          Completed: () => OTPFieldBasicMessage.CompletedOTPField(),
          Rejected: () => undefined
        },
        view: (otpField) =>
          otpField.root(h.div).attr("aria-label", "Verification code").children(
            Array.from({ length: otpField.length }, (_, index) =>
              otpField.input({ element: h.input, index }))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.completed
          ? "Completed: every slot has a digit"
          : `${Redacted.value(model.code).length} of 6 digits. Try pasting 123456.`
      )
    )
})
