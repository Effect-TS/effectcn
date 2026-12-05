import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NumberField as KitNumberField, NumberFieldEvents, NumberFieldProps as KitNumberFieldProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const NumberFieldVariant = Schema.Literals(["default", "stacked"])
export type NumberFieldVariant = typeof NumberFieldVariant.Type

/** The kit's NumberField props, and the `variant` of the group and its buttons. */
const NumberFieldProps = Schema.Struct({ ...KitNumberFieldProps.fields, variant: Schema.optional(NumberFieldVariant) })
export type NumberFieldProps = typeof NumberFieldProps.Type

const stepper =
  "relative shrink-0 text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground active:bg-foreground/10 " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:bg-transparent data-[disabled]:text-muted-foreground/40 " +
  "before:absolute before:top-1/2 before:left-1/2"

const bar = "before:h-[1.5px] before:w-2.5 before:-translate-1/2 before:rounded-full before:bg-current"

const chevron = "before:size-[5px] before:-translate-x-1/2 before:border-t-[1.5px] before:border-l-[1.5px] before:border-current"

const groups = {
  default: "",
  stacked: "[&>input]:border-l-0 [&>input]:text-left"
} as const

const buttons = {
  default: {
    decrement: cn(stepper, bar, "w-8 rounded-l-[calc(var(--radius-md)-1px)]"),
    increment: cn(
      stepper,
      bar,
      "w-8 rounded-r-[calc(var(--radius-md)-1px)]",
      "after:absolute after:top-1/2 after:left-1/2 after:h-[1.5px] after:w-2.5 after:-translate-1/2 after:rotate-90 after:rounded-full after:bg-current"
    )
  },
  stacked: {
    decrement: cn(stepper, chevron, "flex-1 rounded-br-[calc(var(--radius-md)-1px)] before:-translate-y-3/4 before:rotate-225"),
    increment: cn(
      stepper,
      chevron,
      "flex-1 rounded-tr-[calc(var(--radius-md)-1px)] border-b border-input before:-translate-y-1/4 before:rotate-45"
    )
  }
} as const

// The two-headed arrow the scrub area and its cursor show, drawn as a mask.
const arrows = "before:bg-current " +
  "before:[mask:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27M8%208l-4%204%204%204M16%208l4%204-4%204M4%2012h16%27/%3E%3C/svg%3E)_center/contain_no-repeat]"

/**
 * The kit's NumberField with every part styled. It takes the same props and
 * emits the same events. `variant: "stacked"` puts the buttons in a column
 * of chevrons at the end of the group: `numberField.steppers(h.div)`.
 */
export const NumberField = Html.component({
  name: "NumberField",
  props: NumberFieldProps,
  model: Schema.Struct({}),
  message: NumberFieldEvents,
  events: NumberFieldEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitNumberField, {
      props,
      onEmit: (event) => event,
      parts: (numberField) => ({
        ...numberField,
        variant,
        /** Pass `field.root(h.div)` when the number field is a `Field`. */
        root: styled(numberField.root, "inline-flex flex-col items-start gap-1.5"),
        /** A `<label>`. Point its `for` at the input's id, or draw `field.label` instead. */
        label: <B extends View.PartTarget<"label">>(element: B): ReturnType<B["attr"]> =>
          layout("text-[13px] font-medium data-[disabled]:opacity-50")(element).attr(
            "data-disabled",
            numberField.disabled ? "" : undefined
          ),
        /** The bordered box around the input and the buttons. */
        group: styled(
          numberField.group,
          "inline-flex h-8.5 items-stretch rounded-md border border-input bg-background shadow-sm",
          "transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
          "has-[input[aria-invalid=true]]:border-destructive data-[disabled]:opacity-50",
          groups[variant]
        ),
        /** Pass `field.control(h.input)` in a `Field`, or `h.input.attr("id", ...)` for a label. */
        input: styled(
          numberField.input,
          "w-22 min-w-0 border-0 border-x border-input bg-transparent px-2.5 text-center text-[13px] text-foreground tabular-nums outline-none",
          "data-[disabled]:cursor-not-allowed data-[readonly]:text-muted-foreground"
        ),
        /** A minus, or a down chevron when `stacked`. */
        decrement: styled(numberField.decrement, buttons[variant].decrement),
        /** A plus, or an up chevron when `stacked`. */
        increment: styled(numberField.increment, buttons[variant].increment),
        /** The column for the two buttons at the end of a `stacked` group, increment first. */
        steppers: layout("flex w-6 flex-col"),
        /** Drag across it to change the value. Put the label inside it: the arrow goes after. */
        scrubArea: styled(
          numberField.scrubArea,
          "inline-flex cursor-ew-resize items-center gap-1.5 data-[disabled]:cursor-default data-[disabled]:opacity-50",
          "[&_label]:cursor-[inherit] before:order-last before:size-[13px] before:text-muted-foreground",
          arrows
        ),
        /** Stands in for the pointer during a drag, `undefined` otherwise. It is a popover, so its defaults are cleared. */
        scrubAreaCursor: styled(
          numberField.scrubAreaCursor,
          "size-5.5 overflow-visible border-0 bg-transparent p-0 text-foreground before:block before:size-5.5",
          arrows
        )
      })
    })
  }
})

/** What a `NumberField`'s `view` closure receives. */
export type NumberFieldParts = Component.Headless.Parts<typeof NumberField>
