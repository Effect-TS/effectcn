import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menubar as KitMenubar, MenubarProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

/**
 * The kit's Menubar with its root styled. Draw a `Menu` from `#ui/menu` inside
 * the root for each menu, with `variant: "menubar"` for the bar's look of its
 * trigger. The kit sets `data-orientation`, which turns the bar into a column.
 */
export const Menubar = Html.component({
  name: "Menubar",
  props: MenubarProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) =>
    p.child(KitMenubar, {
      props: p.props,
      parts: (menubar) => ({
        ...menubar,
        /** The bar. Label it with `.attr("aria-label", ...)`. */
        root: styled(
          menubar.root,
          "group/menubar inline-flex items-center gap-0.5 rounded-md border bg-background p-[3px] shadow-sm",
          "data-[orientation=vertical]:min-w-40 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch"
        )
      })
    })
})

/** What a `Menubar`'s `view` closure receives. */
export type MenubarParts = Component.Headless.Parts<typeof Menubar>
