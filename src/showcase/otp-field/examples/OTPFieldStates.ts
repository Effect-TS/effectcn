import { Html } from "@effect/ui/html"
import { Redacted, Schema } from "effect"
import { OTPField } from "#ui/otp-field"

const states = [
  { key: "disabled", label: "Disabled", props: { disabled: true } },
  { key: "readonly", label: "Read-only", props: { readOnly: true } }
] as const

export const OTPFieldStates = Html.component({
  name: "OTPFieldStates",
  model: Schema.Struct({ code: Schema.Redacted(Schema.String) }),
  message: Schema.Never
}).make({
  init: () => ({ code: Redacted.make("4821") }),
  update: ($) => $.model,
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      states.map(({ key, label, props }) =>
        h.div.class("flex flex-col items-center gap-1.5").children(
          h.span.class("text-[13px] font-medium").attr("id", `otp-${key}-label`).children(label),
          // A read-only field keeps focus and the arrow keys, and drops every edit.
          OTPField(h, {
            key,
            props: { ...props, value: model.code, length: 4 },
            onEmit: { Updated: () => undefined, Completed: () => undefined, Rejected: () => undefined },
            view: (otpField) =>
              otpField.root(h.div).attr("aria-labelledby", `otp-${key}-label`).children(
                Array.from({ length: otpField.length }, (_, index) =>
                  otpField.input({ element: h.input, index }))
              )
          })
        )
      )
    )
})
