import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField as KitDateField, DateFieldEvents, DateFieldProps as KitDateFieldProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, styled } from "#lib/cn"

const base = "h-8.5 w-44 min-w-0 rounded-md border border-input bg-background px-3 text-[13px] text-foreground " +
  "tabular-nums shadow-sm outline-none transition-[border-color,box-shadow] duration-150 " +
  "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 " +
  "data-[invalid]:border-destructive data-[invalid]:focus-visible:ring-destructive/25 " +
  "data-[readonly]:bg-muted data-[readonly]:shadow-none " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:bg-muted data-[disabled]:opacity-60"

const sizes = {
  default: "",
  sm: "h-7 w-36 rounded-sm px-2 text-xs",
  lg: "h-10 w-52 px-3.5 text-sm"
} as const

const DateFieldSize = Schema.Literals(["sm", "default", "lg"])
export type DateFieldSize = typeof DateFieldSize.Type

/** The kit's DateField props, and the input's `size`. */
const DateFieldProps = Schema.Struct({ ...KitDateFieldProps.fields, size: Schema.optional(DateFieldSize) })
export type DateFieldProps = typeof DateFieldProps.Type

/** The input's classes for a `size`. `#ui/date-picker` draws its input with them. */
export function dateFieldInputClass(size: DateFieldSize): string {
  return cn(base, sizes[size])
}

/**
 * The kit's DateField with its input styled. It takes the same props and
 * emits the same events. `dateField.input(h.input)` is the finished input,
 * with the locale's pattern, such as `mm/dd/yyyy`, as its placeholder.
 */
export const DateField = Html.component({
  name: "DateField",
  props: DateFieldProps,
  model: Schema.Struct({}),
  message: DateFieldEvents,
  events: DateFieldEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitDateField, {
      props,
      onEmit: (event) => event,
      parts: (dateField) => ({
        ...dateField,
        size,
        /** The typed date. Inside a `Field`, pass the decorated input: `dateField.input(field.control(h.input))`. */
        input: <B extends View.PartTarget<"input">>(element: B): ReturnType<B["attr"]> =>
          styled(dateField.input, dateFieldInputClass(size))(element).attr("placeholder", dateField.pattern)
      })
    })
  }
})

/** What a `DateField`'s `view` closure receives. */
export type DateFieldParts = Component.Headless.Parts<typeof DateField>
