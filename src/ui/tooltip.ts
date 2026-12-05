import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip as KitTooltip, TooltipEvents, TooltipProps as KitTooltipProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const variants = {
  default: "bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground",
  rich: "max-w-64 border bg-popover p-3 text-xs leading-relaxed text-foreground shadow-float"
} as const

const TooltipVariant = Schema.Literals(["default", "rich"])
export type TooltipVariant = typeof TooltipVariant.Type

/** The kit's Tooltip props, and the popup's `variant`. */
const TooltipProps = Schema.Struct({ ...KitTooltipProps.fields, variant: Schema.optional(TooltipVariant) })
export type TooltipProps = typeof TooltipProps.Type

/**
 * The kit's Tooltip with every part styled. It takes the same props and emits
 * the same events, so `tooltip.popup(h.div)` is the finished bubble and a
 * class on the element overrides the default one. A `TooltipProvider` from
 * the kit above it groups it with its neighbours.
 */
export const Tooltip = Html.component({
  name: "Tooltip",
  props: TooltipProps,
  model: Schema.Struct({}),
  message: TooltipEvents,
  events: TooltipEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitTooltip, {
      props,
      onEmit: (event) => event,
      parts: (tooltip) => ({
        ...tooltip,
        variant,
        /**
         * The box the kit places next to the trigger. The tooltip's `sideOffset` is its padding.
         * It stays displayed for the length of the popup's exit transition.
         */
        positioner: styled(tooltip.positioner, "transition-[display,overlay] transition-discrete duration-150"),
        /** The bubble. `variant: "rich"` makes it a small card for more than a label. */
        popup: styled(
          tooltip.popup,
          "relative flex origin-[var(--transform-origin)] items-center gap-2 rounded-sm whitespace-nowrap",
          "transition-[opacity,scale] duration-150 ease-out",
          "data-[closed]:scale-95 data-[closed]:opacity-0 starting:scale-95 starting:opacity-0",
          "data-[instant]:duration-0",
          variants[variant],
          variant === "rich" && "flex-col items-stretch gap-1.5 rounded-lg whitespace-normal"
        ),
        /** A small diamond on the popup's edge, in the default variant's colour. The kit points it at the trigger. */
        arrow: styled(
          tooltip.arrow,
          "size-2 rotate-45 rounded-[1px] bg-primary",
          "data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1"
        ),
        /** A keyboard shortcut inside the tooltip, as a `<kbd>`. */
        shortcut: layout("rounded-xs bg-primary-foreground/15 px-1 py-px font-mono text-[11px]")
      })
    })
  }
})

/** What a `Tooltip`'s `view` closure receives. */
export type TooltipParts = Component.Headless.Parts<typeof Tooltip>
