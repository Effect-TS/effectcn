import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Redacted, Schema } from "effect"
import { Button } from "#ui/button"
import { OTPField } from "#ui/otp-field"

const OTPFieldPinMessage = UiSchema.TaggedEnum({
  UpdatedOTPField: { value: Schema.Redacted(Schema.String) },
  PressedReveal: {}
})

export const OTPFieldPin = Html.component({
  name: "OTPFieldPin",
  model: Schema.Struct({ pin: Schema.Redacted(Schema.String), masked: Schema.Boolean }),
  message: OTPFieldPinMessage
}).make({
  init: () => ({ pin: Redacted.make("48"), masked: true }),
  update: {
    UpdatedOTPField: ($, { value }) => $.evolve({ pin: value }),
    PressedReveal: ($) => $.evolve({ masked: (masked) => !masked })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      OTPField(h, {
        // `mask` draws each slot as a password input.
        props: { value: model.pin, length: 4, mask: model.masked, autoComplete: "off", name: "pin", size: "lg" },
        onEmit: {
          Updated: ({ value }) => OTPFieldPinMessage.UpdatedOTPField({ value }),
          Completed: () => undefined,
          Rejected: () => undefined
        },
        view: (otpField) =>
          otpField.root(h.div).attr("aria-label", "Card PIN").children(
            Array.from({ length: otpField.length }, (_, index) =>
              otpField.input({ element: h.input, index }))
          )
      }),
      Button(h, { variant: "ghost", size: "sm", onPress: OTPFieldPinMessage.PressedReveal() })
        .children(model.masked ? "Show PIN" : "Hide PIN")
    )
})
