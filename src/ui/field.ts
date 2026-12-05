import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field as KitField, FieldProps as KitFieldProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const orientations = {
  vertical: "flex-col gap-1.5",
  horizontal: "flex-row items-center justify-between gap-4"
} as const

const FieldOrientation = Schema.Literals(["vertical", "horizontal"])
export type FieldOrientation = typeof FieldOrientation.Type

/** The kit's Field props, and the root's `orientation`. */
const FieldProps = Schema.Struct({ ...KitFieldProps.fields, orientation: Schema.optional(FieldOrientation) })
export type FieldProps = typeof FieldProps.Type

const name = "text-[13px] leading-snug font-medium data-[disabled]:opacity-50 data-[invalid]:text-destructive"

/**
 * The kit's Field with its parts styled. It takes the same props: draw
 * `field.root(h.div)` with `field.label(h.label)`, the control as
 * `field.control(h.input)`, and `field.description(h.p)` and `field.error(h.div)?` under it.
 * It still reads a `Fieldset` around it, styled or not.
 */
export const Field = Html.component({
  name: "Field",
  props: FieldProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { orientation = "vertical", ...props } = p.props
    return p.child(KitField, {
      props,
      parts: (field) => ({
        ...field,
        /**
         * `vertical` stacks the label, the control and the text under it.
         * `horizontal` puts a `content` column on the left and a small control,
         * such as a switch, on the right.
         */
        root: styled(field.root, "flex w-full min-w-0", orientations[orientation]),
        /** The column of label and description in a horizontal field. */
        content: layout("flex min-w-0 flex-col gap-0.5"),
        label: styled(field.label, name),
        /** The name of a field drawn with `field.group`, such as a range slider or a one-time code. */
        legend: styled(field.legend, name),
        /** Needs `described: true` in the props, so the control points at it. */
        description: styled(
          field.description,
          "m-0 text-xs leading-normal text-muted-foreground data-[disabled]:opacity-50"
        ),
        /** `undefined` unless the field is invalid and enabled: `field.error(h.div)?.children(message)`. */
        error: styled(field.error, "text-xs leading-normal text-destructive")
      })
    })
  }
})

/** What a `Field`'s `view` closure receives. */
export type FieldParts = Component.Headless.Parts<typeof Field>
