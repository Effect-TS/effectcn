import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  NavigationMenu as KitNavigationMenu,
  NavigationMenuEvents,
  NavigationMenuProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const itemClasses = cn(
  "flex h-8 items-center gap-1.5 rounded-md px-3 font-medium whitespace-nowrap text-muted-foreground no-underline",
  "outline-none transition-colors duration-150 hover:bg-accent hover:text-accent-foreground",
  "focus-visible:ring-2 focus-visible:ring-ring",
  "group-data-[orientation=vertical]/navigation-menu:w-full",
  "[&_svg]:size-[15px] [&_svg]:shrink-0"
)

/**
 * The kit's NavigationMenu with every part styled. It takes the same props and
 * emits the same events, so `navigationMenu.popup(h.div)` is the finished card
 * and a class on the element overrides the default one.
 */
export const NavigationMenu = Html.component({
  name: "NavigationMenu",
  props: NavigationMenuProps,
  model: Schema.Struct({}),
  message: NavigationMenuEvents,
  events: NavigationMenuEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const orientation = p.props.orientation ?? "horizontal"
    return p.child(KitNavigationMenu, {
      props: p.props,
      onEmit: (event) => event,
      parts: (navigationMenu) => ({
        ...navigationMenu,
        /** The `<nav>` landmark, laid out by the menu's `orientation`. Label it with `.attr("aria-label", ...)`. */
        root: <B extends View.PartTarget<"nav">>(element: B): ReturnType<B["attr"]> =>
          styled(navigationMenu.root, "group/navigation-menu text-[13px]")(element)
            .attr("data-orientation", orientation),
        list: styled(
          navigationMenu.list,
          "m-0 flex list-none items-center gap-1 p-0",
          "group-data-[orientation=vertical]/navigation-menu:flex-col group-data-[orientation=vertical]/navigation-menu:items-stretch",
          "group-data-[orientation=vertical]/navigation-menu:gap-0.5"
        ),
        /** The button that opens the panel of the item with `value`. Put a `chevron` after its label. */
        trigger: styled(
          navigationMenu.trigger,
          itemClasses,
          "group/navigation-menu-trigger cursor-default border-0 bg-transparent",
          "data-[popup-open]:bg-accent data-[popup-open]:text-accent-foreground",
          "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        ),
        /** A small chevron for a trigger, which turns while the trigger's panel is open. */
        chevron: <B extends View.PartTarget<"span">>(element: B): ReturnType<B["attr"]> =>
          layout(
            "ml-0.5 size-1.5 shrink-0 translate-y-[-1px] rotate-45 border-r-[1.5px] border-b-[1.5px] border-current opacity-60",
            "transition-transform duration-150 group-data-[popup-open]/navigation-menu-trigger:translate-y-[1px]",
            "group-data-[popup-open]/navigation-menu-trigger:rotate-[225deg]",
            "group-data-[orientation=vertical]/navigation-menu:ml-auto group-data-[orientation=vertical]/navigation-menu:-rotate-45",
            "group-data-[orientation=vertical]/navigation-menu:translate-y-0",
            "group-data-[orientation=vertical]/navigation-menu:group-data-[popup-open]/navigation-menu-trigger:rotate-[135deg]"
          )(element).attr("aria-hidden", "true"),
        /** A link in the list, beside the triggers. `active` marks the page being shown. */
        link: styled(
          navigationMenu.link,
          itemClasses,
          "data-[active]:bg-brand-wash data-[active]:text-foreground"
        ),
        /** A link in a panel, with a title and a line under it: `.children(h.span..., h.p...)`. */
        panelLink: styled(
          navigationMenu.link,
          "flex flex-col gap-0.5 rounded-md p-3 text-[13px] leading-snug font-medium text-foreground no-underline",
          "outline-none transition-colors duration-150 hover:bg-accent focus-visible:bg-accent",
          "data-[active]:bg-brand-wash",
          "[&_p]:m-0 [&_p]:text-xs [&_p]:font-normal [&_p]:text-muted-foreground"
        ),
        /** The box the kit places next to the open trigger. The menu's `sideOffset` is its padding. */
        positioner: styled(
          navigationMenu.positioner,
          "z-50 transition-[left,top] duration-150 ease-out data-[instant]:duration-0"
        ),
        /** The panel's card. It grows and shrinks to the open panel as the pointer moves between triggers. */
        popup: styled(
          navigationMenu.popup,
          "relative origin-[var(--transform-origin)] rounded-lg border bg-popover text-foreground shadow-float",
          "h-[var(--popup-height,auto)] w-[var(--popup-width,auto)]",
          "transition-[opacity,scale,width,height] duration-150 ease-out",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
        ),
        /** Around the open item's panel. The last panel slides out the way the pointer came from. */
        viewport: styled(
          navigationMenu.viewport,
          "relative h-full overflow-hidden rounded-[inherit]",
          "[&>[data-current]]:transition-[opacity,translate] [&>[data-current]]:duration-150",
          "[&>[data-previous]]:transition-[opacity,translate] [&>[data-previous]]:duration-150",
          "[&>[data-current][data-starting-style]]:opacity-0 [&>[data-previous][data-ending-style]]:opacity-0",
          "data-[activation-direction=right]:[&>[data-current][data-starting-style]]:translate-x-8",
          "data-[activation-direction=left]:[&>[data-current][data-starting-style]]:-translate-x-8",
          "data-[activation-direction=right]:[&>[data-previous][data-ending-style]]:-translate-x-8",
          "data-[activation-direction=left]:[&>[data-previous][data-ending-style]]:translate-x-8"
        ),
        /** A small diamond on the popup's edge, pointing at the open trigger. Leave room with `sideOffset: 10`. */
        arrow: styled(
          navigationMenu.arrow,
          "size-[10px] rotate-45 bg-popover",
          "data-[side=bottom]:-top-[5.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
          "data-[side=top]:-bottom-[5.5px] data-[side=top]:border-r data-[side=top]:border-b",
          "data-[side=right]:-left-[5.5px] data-[side=right]:border-b data-[side=right]:border-l",
          "data-[side=left]:-right-[5.5px] data-[side=left]:border-t data-[side=left]:border-r"
        )
      })
    })
  }
})

/** What a `NavigationMenu`'s `view` closure receives. */
export type NavigationMenuParts = Component.Headless.Parts<typeof NavigationMenu>
