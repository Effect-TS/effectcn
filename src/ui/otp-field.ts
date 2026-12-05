import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { OTPField as KitOTPField, OTPFieldEvents, OTPFieldProps as KitOTPFieldProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const sizes = {
  default: "h-10 w-9 text-base",
  lg: "h-12 w-11 text-lg"
} as const

const OTPFieldSize = Schema.Literals(["default", "lg"])
export type OTPFieldSize = typeof OTPFieldSize.Type

/** The kit's OTPField props, and the slots' `size`. */
const OTPFieldProps = Schema.Struct({ ...KitOTPFieldProps.fields, size: Schema.optional(OTPFieldSize) })
export type OTPFieldProps = typeof OTPFieldProps.Type

/**
 * The kit's OTPField with every part styled. It takes the same props and
 * emits the same events: `otpField.input({ element: h.input, index })` is a
 * finished slot.
 */
export const OTPField = Html.component({
  name: "OTPField",
  props: OTPFieldProps,
  model: Schema.Struct({}),
  message: OTPFieldEvents,
  events: OTPFieldEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitOTPField, {
      props,
      onEmit: (event) => event,
      parts: (otpField) => ({
        ...otpField,
        size,
        /**
         * The row of slots. Name it with `aria-label`, or with a `<label for>` that
         * points at the kit's `id` prop. In a `Field`, pass `field.group(h.div)`.
         */
        root: styled(otpField.root, "flex items-center gap-2"),
        /** One slot. In a `Field`, pass `element: field.member(h.input)`. */
        input: styled(
          otpField.input,
          "rounded-md border border-input bg-background p-0 text-center font-medium text-foreground caret-brand tabular-nums shadow-sm outline-none",
          "transition-[border-color,box-shadow] duration-150 focus:border-ring focus:ring-3 focus:ring-ring/20",
          "aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20",
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:bg-muted",
          sizes[size]
        ),
        /** A few slots that belong together, with a `separator` between two groups. */
        group: layout("flex items-center gap-2"),
        /** A dash between two groups of slots. */
        separator: <B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
          layout("h-0.5 w-3 rounded-full bg-input")(element).attr("aria-hidden", "true")
      })
    })
  }
})

/** What an `OTPField`'s `view` closure receives. */
export type OTPFieldParts = Component.Headless.Parts<typeof OTPField>
