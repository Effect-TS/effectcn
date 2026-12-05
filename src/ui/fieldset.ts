import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Fieldset as KitFieldset, FieldsetProps as KitFieldsetProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const variants = {
  default: "border-0 p-0",
  card: "rounded-lg border border-border bg-card p-5"
} as const

const FieldsetVariant = Schema.Literals(["default", "card"])
export type FieldsetVariant = typeof FieldsetVariant.Type

/** The kit's Fieldset props, and the root's `variant`. */
const FieldsetProps = Schema.Struct({ ...KitFieldsetProps.fields, variant: Schema.optional(FieldsetVariant) })
export type FieldsetProps = typeof FieldsetProps.Type

/**
 * The kit's Fieldset with its parts styled. It takes the same props: draw
 * `fieldset.root(h.fieldset)` with `fieldset.legend(h.div)` and the fields in
 * it. A `Field` inside still reads it, and so does a fieldset nested in it.
 */
export const Fieldset = Html.component({
  name: "Fieldset",
  props: FieldsetProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitFieldset, {
      props,
      parts: (fieldset) => ({
        ...fieldset,
        /** The `<fieldset>`: a column of fields under one legend. `card` draws a border around them. */
        root: styled(fieldset.root, "m-0 flex min-w-0 flex-col gap-4", variants[variant]),
        /** The fieldset's name. Always draw it: the root points at it. */
        legend: styled(fieldset.legend, "text-sm font-semibold data-[disabled]:opacity-50"),
        /** A sentence under the legend. Point the root's `aria-describedby` at its id. */
        description: layout("m-0 mt-1 text-[13px] text-muted-foreground")
      })
    })
  }
})

/** What a `Fieldset`'s `view` closure receives. */
export type FieldsetParts = Component.Headless.Parts<typeof Fieldset>
