import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  CheckboxGroup as KitCheckboxGroup,
  CheckboxGroupEvents,
  CheckboxGroupProps as KitCheckboxGroupProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const orientations = {
  vertical: "grid gap-2.5",
  horizontal: "flex flex-wrap items-center gap-x-4 gap-y-2"
} as const

const CheckboxGroupOrientation = Schema.Literals(["vertical", "horizontal"])
export type CheckboxGroupOrientation = typeof CheckboxGroupOrientation.Type

/** The kit's CheckboxGroup props, and the root's `orientation`. */
const CheckboxGroupProps = Schema.Struct({
  ...KitCheckboxGroupProps.fields,
  orientation: Schema.optional(CheckboxGroupOrientation)
})
export type CheckboxGroupProps = typeof CheckboxGroupProps.Type

/**
 * The kit's CheckboxGroup with its parts styled. Its members are checkboxes
 * from `#ui/checkbox`, each with a `value` prop, drawn inside `checkboxGroup.root(h.div)`.
 */
export const CheckboxGroup = Html.component({
  name: "CheckboxGroup",
  props: CheckboxGroupProps,
  model: Schema.Struct({}),
  message: CheckboxGroupEvents,
  events: CheckboxGroupEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { orientation = "vertical", ...props } = p.props
    return p.child(KitCheckboxGroup, {
      props,
      onEmit: (event) => event,
      parts: (checkboxGroup) => ({
        ...checkboxGroup,
        root: styled(checkboxGroup.root, "min-w-0", orientations[orientation]),
        /** The group's name. Give it an `id` and point the root's `aria-labelledby` at it. */
        legend: layout("text-[13px] leading-5 font-medium"),
        /** A label around one member and its text. It dims with a disabled member, and is bolder around the parent. */
        item: layout(
          "inline-flex cursor-pointer items-center gap-2 text-[13px] leading-4 select-none " +
            "has-[[data-parent]]:font-medium " +
            "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:text-muted-foreground"
        ),
        /** The members under a parent checkbox, indented. */
        members: layout("grid gap-2.5 pl-6")
      })
    })
  }
})

/** What a `CheckboxGroup`'s `view` closure receives. */
export type CheckboxGroupParts = Component.Headless.Parts<typeof CheckboxGroup>
