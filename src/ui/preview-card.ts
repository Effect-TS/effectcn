import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  PreviewCard as KitPreviewCard,
  PreviewCardEvents,
  PreviewCardProps as KitPreviewCardProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const sizes = {
  sm: "w-52",
  default: "w-72"
} as const

const PreviewCardSize = Schema.Literals(["sm", "default"])
export type PreviewCardSize = typeof PreviewCardSize.Type

/** The kit's PreviewCard props, and the popup's `size`. */
const PreviewCardProps = Schema.Struct({ ...KitPreviewCardProps.fields, size: Schema.optional(PreviewCardSize) })
export type PreviewCardProps = typeof PreviewCardProps.Type

/**
 * The kit's PreviewCard with every part styled. It takes the same props and
 * emits the same events, so `previewCard.popup(h.div)` is the finished card and
 * a class on the element overrides the default one.
 */
export const PreviewCard = Html.component({
  name: "PreviewCard",
  props: PreviewCardProps,
  model: Schema.Struct({}),
  message: PreviewCardEvents,
  events: PreviewCardEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitPreviewCard, {
      props,
      onEmit: (event) => event,
      parts: (previewCard) => ({
        ...previewCard,
        size,
        /** The link the card previews, underlined. Each link has its own `delay` and `closeDelay`, and an `id` when there are several. */
        trigger: styled(
          previewCard.trigger,
          "rounded-xs font-medium text-foreground underline decoration-muted-foreground/50 underline-offset-4",
          "transition-colors duration-150 hover:decoration-foreground data-[popup-open]:decoration-foreground"
        ),
        /** The box the kit places next to the link. The card's `sideOffset` is its padding. */
        positioner: styled(previewCard.positioner, "z-50"),
        popup: styled(
          previewCard.popup,
          "relative flex origin-[var(--transform-origin)] flex-col gap-1.5 rounded-lg border bg-popover p-4 text-[13px]",
          "leading-normal text-foreground shadow-float outline-none",
          "h-[var(--popup-height,auto)] transition-[opacity,scale,height] duration-150 ease-out",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[instant]:duration-0",
          "[&_p]:m-0 [&_p]:text-muted-foreground",
          sizes[size]
        ),
        /** A small diamond on the card's edge. The kit points it at the link: leave room with `sideOffset: 10`. */
        arrow: styled(
          previewCard.arrow,
          "size-[10px] rotate-45 bg-popover",
          "data-[side=bottom]:-top-[5.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
          "data-[side=top]:-bottom-[5.5px] data-[side=top]:border-r data-[side=top]:border-b",
          "data-[side=right]:-left-[5.5px] data-[side=right]:border-b data-[side=right]:border-l",
          "data-[side=left]:-right-[5.5px] data-[side=left]:border-t data-[side=left]:border-r"
        ),
        /**
         * Around content that changes with the link, in a card with several links:
         * the content of the last link fades out as the new one fades in.
         */
        viewport: styled(
          previewCard.viewport,
          "relative",
          "[&>[data-current]]:flex [&>[data-current]]:flex-col [&>[data-current]]:gap-1.5",
          "[&>[data-previous]]:flex [&>[data-previous]]:flex-col [&>[data-previous]]:gap-1.5",
          "[&>[data-current]]:transition-opacity [&>[data-current]]:duration-200",
          "[&>[data-previous]]:transition-opacity [&>[data-previous]]:duration-200",
          "[&>[data-current][data-starting-style]]:opacity-0 [&>[data-previous][data-ending-style]]:opacity-0"
        ),
        /** Small muted text in a card: a domain, a handle, a count. */
        meta: layout("text-xs text-muted-foreground")
      })
    })
  }
})

/** What a `PreviewCard`'s `view` closure receives. */
export type PreviewCardParts = Component.Headless.Parts<typeof PreviewCard>
