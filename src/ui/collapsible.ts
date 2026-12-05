import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible as KitCollapsible, CollapsibleEvents, CollapsibleProps as KitCollapsibleProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const triggerBase = "text-[13px] font-medium transition-colors duration-150 " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:size-[15px] [&_svg]:shrink-0"

const triggerVariants = {
  row: "flex w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-foreground hover:bg-accent " +
    "after:mr-1 after:ml-auto after:size-1.5 after:shrink-0 after:-rotate-45 after:border-r-[1.5px] " +
    "after:border-b-[1.5px] after:border-muted-foreground after:transition-transform after:duration-200 " +
    "data-[panel-open]:after:rotate-45",
  icon: "inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-input bg-background " +
    "text-foreground shadow-sm hover:bg-accent",
  link: "inline-flex items-center gap-1.5 rounded-xs text-muted-foreground underline-offset-4 " +
    "hover:text-foreground hover:underline"
} as const

const CollapsibleVariant = Schema.Literals(["row", "icon", "link"])
export type CollapsibleVariant = typeof CollapsibleVariant.Type

/** The kit's Collapsible props, and the trigger's `variant`. */
const CollapsibleProps = Schema.Struct({ ...KitCollapsibleProps.fields, variant: Schema.optional(CollapsibleVariant) })
export type CollapsibleProps = typeof CollapsibleProps.Type

/**
 * The kit's Collapsible with every part styled. It takes the same props and
 * emits the same events. `variant` picks the trigger: a full-width `row` with
 * a chevron, a square `icon` button, or a quiet `link`.
 */
export const Collapsible = Html.component({
  name: "Collapsible",
  props: CollapsibleProps,
  model: Schema.Struct({}),
  message: CollapsibleEvents,
  events: CollapsibleEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "row", ...props } = p.props
    return p.child(KitCollapsible, {
      props,
      onEmit: (event) => event,
      parts: (collapsible) => ({
        ...collapsible,
        variant,
        root: styled(collapsible.root, "w-full"),
        trigger: styled(collapsible.trigger, triggerBase, triggerVariants[variant]),
        /**
         * The panel, whose height animates from the kit's `--collapsible-panel-height`.
         * Keep padding on its children, so it can shrink to nothing.
         */
        panel: styled(
          collapsible.panel,
          "h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-200 ease-out " +
            "data-[starting-style]:h-0 data-[ending-style]:h-0"
        )
      })
    })
  }
})

/** What a `Collapsible`'s `view` closure receives. */
export type CollapsibleParts = Component.Headless.Parts<typeof Collapsible>
