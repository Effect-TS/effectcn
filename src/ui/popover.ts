import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover as KitPopover, PopoverEvents, PopoverProps as KitPopoverProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const sizes = {
  sm: "w-56",
  default: "w-72",
  auto: "w-auto"
} as const

const PopoverSize = Schema.Literals(["sm", "default", "auto"])
export type PopoverSize = typeof PopoverSize.Type

/** The kit's Popover props, and the popup's `size`. */
const PopoverProps = Schema.Struct({ ...KitPopoverProps.fields, size: Schema.optional(PopoverSize) })
export type PopoverProps = typeof PopoverProps.Type

/**
 * The kit's Popover with every part styled. It takes the same props and emits
 * the same events, so `popover.popup(h.div)` is the finished box and a class
 * on the element overrides the default one.
 */
export const Popover = Html.component({
  name: "Popover",
  props: PopoverProps,
  model: Schema.Struct({}),
  message: PopoverEvents,
  events: PopoverEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitPopover, {
      props,
      onEmit: (event) => event,
      parts: (popover) => ({
        ...popover,
        size,
        /** The box the kit places next to the trigger. The popover's `sideOffset` is its padding. */
        positioner: styled(popover.positioner, "z-50 outline-none"),
        popup: styled(
          popover.popup,
          "relative flex origin-[var(--transform-origin)] flex-col gap-2 rounded-lg border bg-popover p-4 text-[13px]",
          "text-foreground shadow-float outline-none",
          "h-[var(--popup-height,auto)] transition-[opacity,scale,height] duration-150 ease-out",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[instant]:duration-0",
          sizes[size]
        ),
        /** A small diamond on the popup's edge. The kit points it at the trigger: leave room with `sideOffset: 12`. */
        arrow: styled(
          popover.arrow,
          "size-[10px] rotate-45 bg-popover",
          "data-[side=bottom]:-top-[5.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
          "data-[side=top]:-bottom-[5.5px] data-[side=top]:border-r data-[side=top]:border-b",
          "data-[side=right]:-left-[5.5px] data-[side=right]:border-b data-[side=right]:border-l",
          "data-[side=left]:-right-[5.5px] data-[side=left]:border-t data-[side=left]:border-r"
        ),
        /**
         * Around content that changes with the trigger, in a popover with several triggers:
         * the content of the last trigger fades out as the new one fades in.
         */
        viewport: styled(
          popover.viewport,
          "relative",
          "[&>[data-current]]:flex [&>[data-current]]:flex-col [&>[data-current]]:gap-2",
          "[&>[data-previous]]:flex [&>[data-previous]]:flex-col [&>[data-previous]]:gap-2",
          "[&>[data-current]]:transition-opacity [&>[data-current]]:duration-200",
          "[&>[data-previous]]:transition-opacity [&>[data-previous]]:duration-200",
          "[&>[data-current][data-starting-style]]:opacity-0 [&>[data-previous][data-ending-style]]:opacity-0"
        ),
        title: styled(popover.title, "m-0 border-0 p-0 text-sm leading-snug font-semibold"),
        description: styled(popover.description, "m-0 text-[13px] leading-normal text-muted-foreground"),
        footer: layout("mt-1 flex flex-wrap items-center justify-end gap-2")
      })
    })
  }
})

/** What a `Popover`'s `view` closure receives. */
export type PopoverParts = Component.Headless.Parts<typeof Popover>
