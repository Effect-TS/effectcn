import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup as KitToggleGroup, ToggleGroupEvents, ToggleGroupProps as KitToggleGroupProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const ToggleGroupVariant = Schema.Literals(["default", "outline"])
export type ToggleGroupVariant = typeof ToggleGroupVariant.Type

const ToggleGroupSize = Schema.Literals(["default", "sm", "lg"])
export type ToggleGroupSize = typeof ToggleGroupSize.Type

/** The kit's ToggleGroup props, and the items' `variant` and `size`. */
const ToggleGroupProps = Schema.Struct({
  ...KitToggleGroupProps.fields,
  variant: Schema.optional(ToggleGroupVariant),
  size: Schema.optional(ToggleGroupSize)
})
export type ToggleGroupProps = typeof ToggleGroupProps.Type

const root = "group/toggle-group inline-flex items-center gap-0.5 rounded-md " +
  "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch " +
  "data-[variant=outline]:gap-0 data-[variant=outline]:shadow-sm"

const item =
  "inline-flex h-8.5 min-w-8.5 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent " +
  "bg-transparent px-2 text-[13px] leading-none font-medium whitespace-nowrap text-foreground select-none " +
  "transition-colors duration-150 hover:bg-muted hover:text-muted-foreground focus-visible:relative focus-visible:z-10 " +
  "data-[pressed]:bg-brand-soft data-[pressed]:text-brand-soft-foreground " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:size-[15px] [&_svg]:shrink-0 " +
  "group-data-[size=sm]/toggle-group:h-7 group-data-[size=sm]/toggle-group:min-w-7 " +
  "group-data-[size=sm]/toggle-group:px-1.5 group-data-[size=sm]/toggle-group:text-xs " +
  "group-data-[size=lg]/toggle-group:h-10 group-data-[size=lg]/toggle-group:min-w-10 " +
  "group-data-[size=lg]/toggle-group:px-3 group-data-[size=lg]/toggle-group:text-sm " +
  "group-data-[variant=outline]/toggle-group:rounded-none group-data-[variant=outline]/toggle-group:border-input"

const joined = {
  horizontal: "group-data-[variant=outline]/toggle-group:not-first:-ml-px " +
    "group-data-[variant=outline]/toggle-group:first:rounded-l-md " +
    "group-data-[variant=outline]/toggle-group:last:rounded-r-md",
  vertical: "justify-start group-data-[variant=outline]/toggle-group:not-first:-mt-px " +
    "group-data-[variant=outline]/toggle-group:first:rounded-t-md " +
    "group-data-[variant=outline]/toggle-group:last:rounded-b-md"
} as const

/**
 * The kit's ToggleGroup with every part styled. It takes the same props and
 * emits the same events. `variant` and `size` are set once on the group and
 * the items follow them: `outline` joins the items into one bordered control.
 */
export const ToggleGroup = Html.component({
  name: "ToggleGroup",
  props: ToggleGroupProps,
  model: Schema.Struct({}),
  message: ToggleGroupEvents,
  events: ToggleGroupEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", variant = "default", ...props } = p.props
    return p.child(KitToggleGroup, {
      props,
      onEmit: (event) => event,
      parts: (toggleGroup) => ({
        ...toggleGroup,
        variant,
        size,
        root: <B extends View.PartTarget<"div">>(element: B): ReturnType<B["attr"]> =>
          styled(toggleGroup.root, root)(element).attrs({ "data-variant": variant, "data-size": size }),
        /** One item, for the `value` of an entry in `items`. Chain its label or icon as children. */
        item: styled(toggleGroup.item, item, joined[toggleGroup.orientation])
      })
    })
  }
})

/** What a `ToggleGroup`'s `view` closure receives. */
export type ToggleGroupParts = Component.Headless.Parts<typeof ToggleGroup>
