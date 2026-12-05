import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Toolbar as KitToolbar, ToolbarProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const control =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-sm border-0 bg-transparent text-[13px] font-medium " +
  "whitespace-nowrap text-foreground no-underline select-none transition-colors duration-150 " +
  "hover:bg-accent hover:text-accent-foreground focus-visible:outline-offset-0 " +
  "[&_svg]:size-4 [&_svg]:shrink-0"

const button = [
  control,
  "group data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[focusable]:pointer-events-auto",
  "data-[focusable]:data-[disabled]:cursor-not-allowed data-[focusable]:data-[disabled]:hover:bg-transparent",
  "data-[pressed]:bg-brand data-[pressed]:text-brand-foreground",
  "data-[popup-open]:bg-accent"
]

/**
 * The kit's Toolbar with every part styled. It takes the same props. The kit
 * sets `data-orientation`, and a vertical toolbar becomes a column.
 */
export const Toolbar = Html.component({
  name: "Toolbar",
  props: ToolbarProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) =>
    p.child(KitToolbar, {
      props: p.props,
      parts: (toolbar) => ({
        ...toolbar,
        /** The bar. Chain `.attr("aria-label", ...)` to name it. */
        root: styled(
          toolbar.root,
          "group/toolbar inline-flex items-center gap-1 rounded-lg border bg-background p-1 shadow-sm",
          "data-[orientation=vertical]:flex-col"
        ),
        /**
         * A square icon button. To stack it on another kit part, pass that part as
         * `element`: a toggle group's item, which fills with the brand colour while
         * pressed, or a menu's trigger.
         */
        button: styled(toolbar.button, ...button, "w-8 min-w-8 px-0"),
        /** A button with a text label, as `button` otherwise. */
        textButton: styled(toolbar.button, ...button, "px-2.5"),
        link: styled(toolbar.link, control, "px-2.5 font-normal text-muted-foreground"),
        /** A text input, which goes last in a horizontal toolbar. */
        input: styled(
          toolbar.input,
          "h-8 w-44 rounded-sm border border-input bg-background px-2.5 text-[13px] text-foreground outline-none",
          "transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-ring",
          "data-[disabled]:opacity-50"
        ),
        /** Items that can be disabled together, by their entry in the `groups` prop. */
        group: styled(toolbar.group, "flex items-center gap-0.5 data-[orientation=vertical]:flex-col"),
        /** A line between items, across the toolbar's direction. */
        separator: styled(
          toolbar.separator,
          "shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px",
          "data-[orientation=horizontal]:w-6 data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:h-5",
          "data-[orientation=vertical]:w-px"
        )
      })
    })
})

/** What a `Toolbar`'s `view` closure receives. */
export type ToolbarParts = Component.Headless.Parts<typeof Toolbar>
