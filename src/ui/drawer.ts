import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  Drawer as KitDrawer,
  DrawerEvents,
  DrawerProps as KitDrawerProps,
  DrawerProvider as KitDrawerProvider,
  DrawerProviderProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

// Where the viewport puts the popup, by the direction a swipe dismisses it in.
const viewports = {
  down: "items-end justify-center",
  up: "items-start justify-center",
  left: "items-stretch justify-start",
  right: "items-stretch justify-end"
} as const

// The edge the popup sits on, where it slides in from, and a strip of its own
// colour past that edge, so a swipe the other way shows no gap.
const edges = {
  down: "w-full max-h-[calc(100%-3rem)] rounded-t-xl border-t " +
    "data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full " +
    "after:inset-x-0 after:top-full after:h-[50vh] " +
    "data-[nested-drawer-open]:translate-y-[calc(var(--nested-drawers)*-14px)]",
  up: "w-full max-h-[calc(100%-3rem)] rounded-b-xl border-b " +
    "data-[ending-style]:-translate-y-full data-[starting-style]:-translate-y-full " +
    "after:inset-x-0 after:bottom-full after:h-[50vh]",
  left: "h-full w-[min(24rem,85%)] border-r " +
    "data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full " +
    "after:inset-y-0 after:right-full after:w-[50vw]",
  right: "h-full w-[min(24rem,85%)] border-l " +
    "data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full " +
    "after:inset-y-0 after:left-full after:w-[50vw]"
} as const

const DrawerSize = Schema.Literals(["auto", "full"])
export type DrawerSize = typeof DrawerSize.Type

/** The kit's Drawer props, and the popup's `size`. */
const DrawerProps = Schema.Struct({ ...KitDrawerProps.fields, size: Schema.optional(DrawerSize) })
export type DrawerProps = typeof DrawerProps.Type

/**
 * The kit's Drawer with every part styled, on the edge named by its
 * `swipeDirection`. It takes the same props and emits the same events. With
 * `topLayer: false` its backdrop and viewport fill the nearest positioned
 * ancestor instead of the screen.
 */
export const Drawer = Html.component({
  name: "Drawer",
  props: DrawerProps,
  model: Schema.Struct({}),
  message: DrawerEvents,
  events: DrawerEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "auto", ...props } = p.props
    const layer = props.topLayer === false ? "absolute" : "fixed"
    return p.child(KitDrawer, {
      props,
      onEmit: (event) => event,
      parts: (drawer) => ({
        ...drawer,
        size,
        /** The layer that dims the page. It fades with a swipe, and with snap points shows only near full height. */
        backdrop: styled(
          drawer.backdrop,
          layer,
          "inset-0 bg-[color-mix(in_oklab,var(--shadow-color)_45%,transparent)]",
          "opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-300",
          "data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[swiping]:duration-0"
        ),
        /** Puts the popup on the drawer's edge. Presses pass through it to the backdrop or the page. */
        viewport: styled(drawer.viewport, layer, "pointer-events-none inset-0 flex", viewports[drawer.swipeDirection]),
        /** The drawer's panel. `size: "full"` gives a bottom sheet its full height, which snap points need. */
        popup: styled(
          drawer.popup,
          "pointer-events-auto relative flex touch-none flex-col bg-popover text-sm text-foreground shadow-float outline-none",
          "translate-x-[var(--drawer-swipe-movement-x)]",
          "translate-y-[calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y))]",
          "scale-[calc(1-0.04*var(--nested-drawers))] data-[nested-drawer-open]:brightness-95",
          "transition-[translate,scale,filter] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          "data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*300ms)]",
          "after:pointer-events-none after:absolute after:bg-inherit",
          edges[drawer.swipeDirection],
          size === "full" && "h-[calc(100%-3rem)]"
        ),
        /** The grab bar at the top of a bottom sheet. */
        handle: layout("mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-border"),
        /** The grab bar as a button that moves the sheet to its next snap point. Give it an `aria-label`. */
        snapTrigger: styled(
          drawer.snapTrigger,
          "mx-auto mt-1 flex h-7 w-16 shrink-0 items-center justify-center rounded-sm",
          "after:h-1 after:w-10 after:rounded-full after:bg-border after:transition-colors hover:after:bg-muted-foreground"
        ),
        /** A live region that reads the current snap point to screen readers. It shows nothing. */
        snapStatus: styled(drawer.snapStatus, "sr-only"),
        /** The column inside the popup, kept to a readable width on a wide screen. */
        column: layout("mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col gap-4 p-5"),
        header: layout("flex flex-col gap-1.5"),
        title: styled(drawer.title, "m-0 border-0 p-0 text-[16px] leading-snug font-semibold tracking-tight"),
        description: styled(drawer.description, "m-0 text-[13px] leading-normal text-muted-foreground"),
        /** A scrolling area in the column. Inside it a mouse drag selects text and a touch scrolls, instead of swiping. */
        content: styled(drawer.content, "-mx-5 min-h-0 flex-1 touch-pan-y overflow-y-auto border-t px-5 py-3"),
        footer: layout("mt-auto flex flex-wrap items-center justify-end gap-2")
      })
    })
  }
})

/** What a `Drawer`'s `view` closure receives. */
export type DrawerParts = Component.Headless.Parts<typeof Drawer>

/**
 * The kit's DrawerProvider with its parts styled: the page around its drawers
 * steps back while one is open, and follows a swipe.
 */
export const DrawerProvider = Html.component({
  name: "DrawerProvider",
  props: DrawerProviderProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) =>
    p.child(KitDrawerProvider, {
      props: p.props,
      parts: (drawerProvider) => ({
        ...drawerProvider,
        /** The page around the drawers. It scales back while one is open. */
        indent: styled(
          drawerProvider.indent,
          "relative h-full origin-top bg-background",
          "transition-[scale,translate,border-radius] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          "data-[active]:translate-y-[calc(10px*(1-var(--drawer-swipe-progress)))]",
          "data-[active]:scale-[calc(0.94+0.06*var(--drawer-swipe-progress))] data-[active]:rounded-xl"
        ),
        /** What shows around the indent while it has stepped back. */
        indentBackground: styled(drawerProvider.indentBackground, "absolute inset-0 bg-[var(--shadow-color)]")
      })
    })
})

/** What a `DrawerProvider`'s `view` closure receives. */
export type DrawerProviderParts = Component.Headless.Parts<typeof DrawerProvider>
