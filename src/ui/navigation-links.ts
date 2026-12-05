import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks as KitNavigationLinks, NavigationLinksProps as KitNavigationLinksProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const NavigationLinksVariant = Schema.Literals(["default", "segmented"])
export type NavigationLinksVariant = typeof NavigationLinksVariant.Type

/** The kit's NavigationLinks props, and the `variant`: `"segmented"` puts the links on a muted track. */
const NavigationLinksProps = Schema.Struct({
  ...KitNavigationLinksProps.fields,
  variant: Schema.optional(NavigationLinksVariant)
})
export type NavigationLinksProps = typeof NavigationLinksProps.Type

/**
 * The kit's NavigationLinks with every part styled. `orientation` lays the
 * links out in a row or a column as well as picking the arrow keys.
 */
export const NavigationLinks = Html.component({
  name: "NavigationLinks",
  props: NavigationLinksProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    const orientation = props.orientation ?? "horizontal"
    return p.child(KitNavigationLinks, {
      props,
      parts: (navigationLinks) => ({
        ...navigationLinks,
        variant,
        orientation,
        /** The `<nav>` landmark. Chain `.attr("aria-label", ...)` when the page has more than one. */
        root: <B extends View.PartTarget<"nav">>(element: B): ReturnType<B["attr"]> =>
          styled(navigationLinks.root, "group/navigation-links text-[13px]")(element).attrs({
            "data-orientation": orientation,
            "data-variant": variant
          }),
        list: styled(
          navigationLinks.list,
          "m-0 flex list-none items-center gap-1 p-0",
          "group-data-[orientation=vertical]/navigation-links:flex-col group-data-[orientation=vertical]/navigation-links:items-stretch",
          "group-data-[orientation=vertical]/navigation-links:gap-0.5",
          "group-data-[variant=segmented]/navigation-links:rounded-lg group-data-[variant=segmented]/navigation-links:bg-muted",
          "group-data-[variant=segmented]/navigation-links:p-1"
        ),
        /**
         * One link, `{ element, active }`. `active` fills the page being shown, and
         * an `aria-disabled` on the element dims it, and the arrow keys skip it.
         */
        link: styled(
          navigationLinks.link,
          "flex h-8 items-center gap-2 rounded-md px-3 font-medium whitespace-nowrap text-muted-foreground no-underline",
          "transition-colors duration-150 hover:bg-accent hover:text-accent-foreground",
          "data-[active]:bg-brand-wash data-[active]:text-foreground",
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          "group-data-[variant=segmented]/navigation-links:h-7 group-data-[variant=segmented]/navigation-links:rounded-sm",
          "group-data-[variant=segmented]/navigation-links:hover:bg-transparent",
          "group-data-[variant=segmented]/navigation-links:hover:text-foreground",
          "group-data-[variant=segmented]/navigation-links:data-[active]:bg-background",
          "group-data-[variant=segmented]/navigation-links:data-[active]:text-foreground",
          "group-data-[variant=segmented]/navigation-links:data-[active]:shadow-sm",
          "[&_svg]:size-[15px] [&_svg]:shrink-0"
        ),
        /** A heading between the links of a vertical list: an `<li>` the arrow keys pass over. */
        title: <B extends View.PartTarget<"li">>(element: B): ReturnType<B["attr"]> =>
          layout("px-3 pt-4 pb-1 text-xs font-medium text-muted-foreground first:pt-1")(element).attr(
            "role",
            "presentation"
          ),
        /** A count at the end of a link. */
        badge: layout(
          "ml-auto rounded-full bg-brand-wash px-1.5 text-[11px] leading-[18px] font-medium text-foreground tabular-nums"
        )
      })
    })
  }
})

/** What a `NavigationLinks`' `view` closure receives. */
export type NavigationLinksParts = Component.Headless.Parts<typeof NavigationLinks>
