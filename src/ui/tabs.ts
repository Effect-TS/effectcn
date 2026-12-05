import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs as KitTabs, TabsEvents, TabsProps as KitTabsProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const lists = {
  underline: "gap-1 data-[orientation=horizontal]:border-b data-[orientation=vertical]:w-44",
  segmented: "w-fit gap-0.5 rounded-md bg-muted p-[3px] data-[orientation=vertical]:w-44"
} as const

const tab =
  "relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 " +
  "text-[13px] font-medium whitespace-nowrap text-muted-foreground no-underline outline-offset-0 select-none " +
  "transition-colors duration-150 hover:text-foreground data-[active]:text-foreground " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:hover:text-muted-foreground " +
  "data-[orientation=vertical]:justify-start [&_svg]:size-3.5 [&_svg]:shrink-0 " +
  "group-data-[variant=underline]/tabs-list:h-9 group-data-[variant=segmented]/tabs-list:h-7 " +
  "group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:h-8 " +
  "group-data-[fill]/tabs-list:flex-1"

const TabsVariant = Schema.Literals(["underline", "segmented"])
export type TabsVariant = typeof TabsVariant.Type

/** The kit's Tabs props, the list's `variant`, and `fill`, which stretches the tabs over the list's width. */
const TabsProps = Schema.Struct({
  ...KitTabsProps.fields,
  variant: Schema.optional(TabsVariant),
  fill: Schema.optional(Schema.Boolean)
})
export type TabsProps = typeof TabsProps.Type

/**
 * The kit's Tabs with every part styled. It takes the same props and emits the
 * same events. `variant` `"underline"` draws a line under the active tab,
 * `"segmented"` a raised pill behind it; a vertical list always fills the
 * active tab's background.
 */
export const Tabs = Html.component({
  name: "Tabs",
  props: TabsProps,
  model: Schema.Struct({}),
  message: TabsEvents,
  events: TabsEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { fill = false, variant = "underline", ...props } = p.props
    return p.child(KitTabs, {
      props,
      onEmit: (event) => event,
      parts: (tabs) => ({
        ...tabs,
        variant,
        fill,
        /** Around the list and the panels. A vertical root puts the list beside the panels. */
        root: styled(
          tabs.root,
          "flex w-full gap-4 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:gap-6"
        ),
        /** The row or column of tabs. */
        list: <B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
          styled(
            tabs.list,
            "group/tabs-list relative isolate flex shrink-0 data-[orientation=vertical]:flex-col",
            "data-[fill]:w-full",
            lists[variant]
          )(element).attrs({ "data-variant": variant, "data-fill": fill ? "" : undefined }),
        /** One tab, a `<button>`, or an `<a>` whose `href` a click and Enter follow. */
        tab: styled(tabs.tab, tab),
        /**
         * The mark that slides to the active tab, placed with the `--active-tab-*`
         * variables the kit measures. Put it inside the list.
         */
        indicator: styled(
          tabs.indicator,
          "pointer-events-none absolute top-0 left-0 transition-[translate,width,height] duration-200 ease-out",
          "w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]",
          "group-data-[variant=underline]/tabs-list:data-[orientation=horizontal]:top-auto",
          "group-data-[variant=underline]/tabs-list:data-[orientation=horizontal]:-bottom-px",
          "group-data-[variant=underline]/tabs-list:data-[orientation=horizontal]:h-0.5",
          "group-data-[variant=underline]/tabs-list:data-[orientation=horizontal]:bg-brand",
          "group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:h-[var(--active-tab-height)]",
          "group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:translate-y-[var(--active-tab-top)]",
          "group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:rounded-sm",
          "group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:bg-accent",
          "group-data-[variant=segmented]/tabs-list:h-[var(--active-tab-height)]",
          "group-data-[variant=segmented]/tabs-list:translate-y-[var(--active-tab-top)]",
          "group-data-[variant=segmented]/tabs-list:rounded-sm",
          "group-data-[variant=segmented]/tabs-list:bg-background",
          "group-data-[variant=segmented]/tabs-list:shadow-sm"
        ),
        /** The content of one tab. Fades in. */
        panel: styled(
          tabs.panel,
          "min-w-0 flex-1 rounded-sm text-[13px] transition-opacity duration-200",
          "data-[starting-style]:opacity-0 data-[ending-style]:hidden"
        )
      })
    })
  }
})

/** What a `Tabs`' `view` closure receives. */
export type TabsParts = Component.Headless.Parts<typeof Tabs>
