import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox as KitCheckbox, CheckboxEvents, CheckboxProps as KitCheckboxProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const variants = {
  default: "inline-grid size-4 shrink-0 place-items-center rounded-xs border border-input bg-background p-0 " +
    "text-brand-foreground shadow-sm transition-colors duration-150 hover:border-muted-foreground " +
    "data-[checked]:border-brand data-[checked]:bg-brand " +
    "data-[indeterminate]:border-brand data-[indeterminate]:bg-brand " +
    "data-[readonly]:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
  chip: "inline-flex h-7.5 min-w-10 items-center justify-center rounded-full border border-input bg-background px-2.5 " +
    "text-xs font-medium text-foreground transition-colors duration-150 hover:bg-accent " +
    "data-[checked]:border-brand data-[checked]:bg-brand data-[checked]:text-brand-foreground " +
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
} as const

const CheckboxVariant = Schema.Literals(["default", "chip"])
export type CheckboxVariant = typeof CheckboxVariant.Type

/** The kit's Checkbox props, and the root's `variant`. */
const CheckboxProps = Schema.Struct({ ...KitCheckboxProps.fields, variant: Schema.optional(CheckboxVariant) })
export type CheckboxProps = typeof CheckboxProps.Type

/**
 * The kit's Checkbox with every part styled. It takes the same props and
 * emits the same events: `checkbox.root(h.button).children(checkbox.indicator(h.span))`
 * is the finished box, and a class on the element overrides the default one.
 * `variant: "chip"` draws the root as a pill with its text inside, and no indicator.
 */
export const Checkbox = Html.component({
  name: "Checkbox",
  props: CheckboxProps,
  model: Schema.Struct({}),
  message: CheckboxEvents,
  events: CheckboxEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitCheckbox, {
      props,
      onEmit: (event) => event,
      parts: (checkbox) => ({
        ...checkbox,
        /** The box. Put the indicator in it, or the text when it is a chip. */
        root: styled(checkbox.root, variants[variant]),
        /** The tick, or a dash while indeterminate. Both are borders, so there is no icon to ship. */
        indicator: styled(
          checkbox.indicator,
          "-mt-0.5 h-[5px] w-[9px] -rotate-45 border-b-[1.5px] border-l-[1.5px] border-current " +
            "data-[unchecked]:hidden " +
            "data-[indeterminate]:mt-0 data-[indeterminate]:h-0 data-[indeterminate]:w-2 " +
            "data-[indeterminate]:rotate-0 data-[indeterminate]:border-l-0"
        ),
        /** A label around the root, or beside it with `for`. It dims with a disabled checkbox inside it. */
        label: layout(
          "inline-flex cursor-pointer items-center gap-2 text-[13px] leading-4 font-medium select-none " +
            "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:text-muted-foreground"
        )
      })
    })
  }
})

/** What a `Checkbox`'s `view` closure receives. */
export type CheckboxParts = Component.Headless.Parts<typeof Checkbox>
