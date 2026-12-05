import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ScrollArea as KitScrollArea, ScrollAreaProps as KitScrollAreaProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

// Each mask is one literal, so Tailwind's scanner sees the whole class.
const fades = {
  none: "",
  y: "[mask-image:linear-gradient(to_bottom,transparent,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,0px))),transparent)]",
  x: "[mask-image:linear-gradient(to_right,transparent,black_min(40px,var(--scroll-area-overflow-x-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-x-end,0px))),transparent)]"
} as const

const visibilities = {
  hover: "opacity-0 data-[hovering]:opacity-100 data-[scrolling]:opacity-100",
  always: "opacity-100"
} as const

const ScrollAreaFade = Schema.Literals(["none", "x", "y"])
export type ScrollAreaFade = typeof ScrollAreaFade.Type

const ScrollAreaScrollbars = Schema.Literals(["hover", "always"])
export type ScrollAreaScrollbars = typeof ScrollAreaScrollbars.Type

/** The kit's ScrollArea props, the viewport's `fade`, and when the `scrollbars` show. */
const ScrollAreaProps = Schema.Struct({
  ...KitScrollAreaProps.fields,
  fade: Schema.optional(ScrollAreaFade),
  scrollbars: Schema.optional(ScrollAreaScrollbars)
})
export type ScrollAreaProps = typeof ScrollAreaProps.Type

const thumb = layout(
  "flex-1 rounded-full bg-foreground/25 transition-colors duration-150 hover:bg-foreground/40 " +
    "data-[scrolling]:bg-foreground/40"
)

/**
 * The kit's ScrollArea with every part styled. Give the root a size:
 * `scrollArea.root(h.div.class("h-64 w-56"))`.
 */
export const ScrollArea = Html.component({
  name: "ScrollArea",
  props: ScrollAreaProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { fade = "none", scrollbars = "hover", ...props } = p.props
    return p.child(KitScrollArea, {
      props,
      parts: (scrollArea) => {
        const scrollbar = styled(
          scrollArea.scrollbar,
          "z-10 flex touch-none p-0.5 transition-opacity duration-150 select-none " +
            "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col " +
            "data-[orientation=vertical]:w-2.5",
          visibilities[scrollbars]
        )
        return {
          ...scrollArea,
          fade,
          scrollbars,
          /** The frame. */
          root: styled(scrollArea.root, "overflow-hidden rounded-md border bg-background"),
          /**
           * The element that scrolls. `fade` masks the edges the content overflows,
           * so an edge with nothing beyond it stays sharp.
           */
          viewport: styled(
            scrollArea.viewport,
            "size-full overscroll-contain rounded-[inherit] -outline-offset-2 [&::-webkit-scrollbar]:hidden",
            fades[fade]
          ),
          /** A scrollbar, `{ element, thumb, orientation?, keepMounted? }`, with both styled. */
          scrollbar: ((options) =>
            scrollbar({ ...options, thumb: thumb(options.thumb) as typeof options.thumb })) as typeof scrollbar,
          corner: styled(scrollArea.corner, "bg-transparent")
        }
      }
    })
  }
})

/** What a `ScrollArea`'s `view` closure receives. */
export type ScrollAreaParts = Component.Headless.Parts<typeof ScrollArea>
