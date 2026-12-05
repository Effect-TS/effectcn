import type { View } from "@effect/ui"
import type { ContextMenuEvents, ContextMenuProps, MenuEvents, MenuProps } from "@effect/ui-kit"
import type * as AsyncResult from "effect/reactivity/AsyncResult"
import * as Struct from "effect/Struct"
import { styled } from "#lib/cn"
import { Menu, type MenuParts } from "#ui/menu"

/**
 * What a `ContextMenu`'s `view` gets: the styled `Menu`'s parts, with the area
 * that opens it as `trigger` and without the parts for a button, a submenu
 * trigger, a viewport and a filter.
 */
export type ContextMenuParts =
  & Omit<
    MenuParts,
    | "trigger"
    | "chevron"
    | "contextTrigger"
    | "submenuTrigger"
    | "viewport"
    | "list"
    | "input"
    | "clear"
    | "empty"
    | "nested"
    | "nothingMatches"
    | "transitioning"
    | "activationDirection"
  >
  & { readonly trigger: MenuParts["contextTrigger"] }

const omitted = [
  "trigger",
  "chevron",
  "contextTrigger",
  "submenuTrigger",
  "viewport",
  "list",
  "input",
  "clear",
  "empty",
  "nested",
  "nothingMatches",
  "transitioning",
  "activationDirection"
] as const

const handlers = <Msg>(
  onEmit: View.Child.Options<ContextMenuProps, ContextMenuEvents, Msg>["onEmit"]
): View.Child.Options<MenuProps, MenuEvents, Msg>["onEmit"] =>
  onEmit === undefined
    ? undefined
    : typeof onEmit === "function"
    ? (event) => event._tag === "RequestedQuery" ? undefined : onEmit(event)
    : { ...onEmit, RequestedQuery: () => undefined }

/**
 * The kit's ContextMenu with the styled `Menu`'s parts. Call it as the kit's:
 * the `view` draws the area with `contextMenu.trigger(h.div.class(...))`, which
 * a right click or a long press opens the menu over, and the menu with
 * `contextMenu.positioner` and the items inside it. Give each of several
 * triggers an `id` (and a `key`): `RequestedOpen` reports which one.
 */
export const ContextMenu = <Msg, RV = never, RF = never>(
  h: View.Helper<Msg, unknown>,
  options:
    & View.Child.Options<ContextMenuProps, ContextMenuEvents, NoInfer<Msg>>
    & {
      /** Shown if the context menu fails, until its key changes. Without it, it is blank. */
      readonly fallback?: ((result: AsyncResult.Failure<never, unknown>) => View.Content<NoInfer<Msg>, RF>) | undefined
      /** The context menu's whole view, from its parts. */
      readonly view: (parts: ContextMenuParts) => View.Content<NoInfer<Msg>, RV>
    }
): ReturnType<typeof Menu<Msg, RV, RF>> =>
  Menu<Msg, RV, RF>(h, {
    ...options,
    onEmit: handlers(options.onEmit),
    view: (menu) =>
      options.view({
        ...Struct.omit(menu, omitted),
        trigger: styled(
          menu.contextTrigger,
          "outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-ring"
        )
      })
  })
