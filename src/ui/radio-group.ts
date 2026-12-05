import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup as KitRadioGroup, RadioGroupEvents, RadioGroupProps as KitRadioGroupProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const orientations = {
  vertical: "grid gap-2.5",
  horizontal: "flex flex-wrap items-center gap-x-5 gap-y-2"
} as const

const RadioGroupOrientation = Schema.Literals(["vertical", "horizontal"])
export type RadioGroupOrientation = typeof RadioGroupOrientation.Type

/** The kit's RadioGroup props, and the root's `orientation`. */
const RadioGroupProps = Schema.Struct({
  ...KitRadioGroupProps.fields,
  orientation: Schema.optional(RadioGroupOrientation)
})
export type RadioGroupProps = typeof RadioGroupProps.Type

/**
 * The kit's RadioGroup with every part styled. It takes the same props and
 * emits the same events: `radioGroup.radio({ element: h.button, value })` is
 * the finished circle, with `radioGroup.indicator({ element: h.span, value })`
 * in it. The arrow keys move and pick in both orientations.
 */
export const RadioGroup = Html.component({
  name: "RadioGroup",
  props: RadioGroupProps,
  model: Schema.Struct({}),
  message: RadioGroupEvents,
  events: RadioGroupEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { orientation = "vertical", ...props } = p.props
    return p.child(KitRadioGroup, {
      props,
      onEmit: (event) => event,
      parts: (radioGroup) => ({
        ...radioGroup,
        root: styled(radioGroup.root, "group/radio-group min-w-0", orientations[orientation]),
        /** One radio, for the `value` of an entry in `items`. Put its indicator in it. */
        radio: styled(
          radioGroup.radio,
          "inline-grid size-4 shrink-0 place-items-center rounded-full border border-input bg-background p-0 shadow-sm " +
            "transition-colors duration-150 hover:border-muted-foreground data-[checked]:border-brand " +
            "data-[readonly]:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 " +
            "group-aria-[invalid=true]/radio-group:border-destructive"
        ),
        /** The dot. The kit keeps it mounted for one transition after its radio is unchecked, so it scales out. */
        indicator: styled(
          radioGroup.indicator,
          "size-2 rounded-full bg-brand transition-[scale] duration-150 " +
            "data-[starting-style]:scale-0 data-[ending-style]:scale-0"
        ),
        /** The group's name. Give it an `id` and point the root's `aria-labelledby` at it. */
        legend: layout("text-[13px] leading-5 font-medium"),
        /** A label for one radio: around it, or beside it with `for`. It dims with a disabled radio inside it. */
        label: layout(
          "inline-flex cursor-pointer items-center gap-2 text-[13px] leading-4 select-none " +
            "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:text-muted-foreground"
        )
      })
    })
  }
})

/** What a `RadioGroup`'s `view` closure receives. */
export type RadioGroupParts = Component.Headless.Parts<typeof RadioGroup>
