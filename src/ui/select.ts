import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select as KitSelect, SelectEvents, SelectProps as KitSelectProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const triggerSizes = {
  sm: "h-7 min-w-36 gap-1.5 rounded-sm pr-2 pl-2.5 text-xs",
  default: "h-8.5 min-w-48 pr-2.5 pl-3 text-[13px]",
  lg: "h-10 min-w-56 pr-3 pl-3.5 text-sm"
} as const

const popupSizes = {
  sm: "text-xs [&_[role=option]]:min-h-6.5 [&_[role=option]]:px-1.5 [&_[role=option]]:py-0.5",
  default: "text-[13px]",
  lg: "text-sm [&_[role=option]]:min-h-8.5 [&_[role=option]]:px-2.5"
} as const

const SelectSize = Schema.Literals(["sm", "default", "lg"])
export type SelectSize = typeof SelectSize.Type

/** The kit's Select props, and the trigger's and the popup's `size`. */
const SelectProps = Schema.Struct({ ...KitSelectProps.fields, size: Schema.optional(SelectSize) })
export type SelectProps = typeof SelectProps.Type

// The arrows stay mounted and show on `data-visible`: an arrow that came and went in front of the list would
// shift the list's place among the popup's children, and the list would be built again, losing its scroll.
const scrollArrow =
  "inset-x-0 z-10 hidden h-6 cursor-default place-items-center rounded-lg bg-popover data-[visible]:grid " +
  "before:size-1.5 before:rotate-45 before:border-muted-foreground"

const keptMounted = <F extends (options: never) => unknown>(part: F): F =>
  ((options: object) => (part as unknown as (options: object) => unknown)({ keepMounted: true, ...options })) as unknown as F

// The press opens the popup and the kit moves focus into it. Left alone, the browser would then focus the
// pressed button, and the kit closes a popup that covers its trigger when the trigger takes focus.
const keepFocusOnPress = <B>(element: B): B =>
  (element as unknown as { readonly on: (...args: ReadonlyArray<unknown>) => B })
    .on("mousedown", () => undefined, { preventDefault: "always" })

/**
 * The kit's Select with every part styled. It takes the same props and emits
 * the same events, so `select.trigger(h.button)` is the finished button and a
 * class on the element overrides the default one.
 */
export const Select = Html.component({
  name: "Select",
  props: SelectProps,
  model: Schema.Struct({}),
  message: SelectEvents,
  events: SelectEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitSelect, {
      props,
      onEmit: (event) => event,
      parts: (select) => ({
        ...select,
        size,
        /** The text above the trigger. It names the trigger, and a click focuses it. */
        label: styled(select.label, "mb-1.5 cursor-default text-[13px] leading-snug font-medium"),
        /** The button that opens the popup. Put `value` and `icon` inside. */
        trigger: <B extends View.PartTarget<"button">>(element: B): ReturnType<B["attr"]> =>
          styled(
            select.trigger,
            "inline-flex items-center justify-between gap-2 rounded-md border border-input bg-background text-start",
            "leading-none whitespace-nowrap text-foreground shadow-sm select-none",
            "transition-colors duration-150 hover:bg-accent data-[popup-open]:bg-accent",
            "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:hover:bg-background",
            "data-[readonly]:cursor-default data-[readonly]:bg-muted",
            triggerSizes[size]
          )(keepFocusOnPress(element)),
        value: styled(select.value, "min-w-0 truncate leading-snug data-[placeholder]:text-muted-foreground"),
        /** The chevron inside the trigger. */
        icon: styled(
          select.icon,
          "mx-1 mb-[3px] size-[7px] shrink-0 rotate-45 border-r-[1.5px] border-b-[1.5px] border-muted-foreground"
        ),
        /**
         * Its vertical margin is the gap the kit keeps to the viewport's edges
         * while the popup covers the trigger.
         */
        positioner: styled(select.positioner, "outline-none data-[side=none]:my-2.5"),
        /**
         * The box with the options. Over the trigger (`data-side="none"`) it only
         * fades and has no `max-height`: the kit measures it to line the selected
         * option up with the trigger's text, and a scale or a cap would throw that
         * off. Next to the trigger it also scales and stops at 20rem.
         */
        popup: styled(
          select.popup,
          "relative box-border max-w-[var(--available-width)] min-w-[max(var(--anchor-width),10rem)] overflow-y-auto",
          "rounded-lg border bg-popover p-1 text-foreground shadow-float outline-none",
          "max-h-[min(var(--available-height),20rem)] data-[side=none]:max-h-none",
          "origin-[var(--transform-origin)] transition-[opacity,scale] duration-150",
          "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
          "not-data-[side=none]:data-[starting-style]:scale-95 not-data-[side=none]:data-[ending-style]:scale-95",
          "data-[side=none]:[scrollbar-width:none]",
          "has-[>[role=listbox]]:flex has-[>[role=listbox]]:flex-col",
          "has-[>[role=listbox]]:overflow-hidden has-[>[role=listbox]]:p-0",
          popupSizes[size]
        ),
        /** The scrolling part of a popup that also holds scroll arrows. */
        list: styled(select.list, "min-h-0 flex-1 overflow-y-auto p-1 outline-none [scrollbar-width:none]"),
        /** One option. Put `itemText` and `itemIndicator` inside. */
        item: styled(
          select.item,
          "flex min-h-7.5 cursor-default scroll-my-1 items-center gap-2 rounded-sm px-2 py-1 leading-snug outline-none",
          "select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
          "data-[selected]:font-medium data-[disabled]:text-muted-foreground data-[disabled]:opacity-60",
          "[&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
        ),
        /** The option's label, which the kit lines up with the trigger's text. */
        itemText: styled(select.itemText, "min-w-0 flex-1 whitespace-nowrap"),
        /** The tick of a selected option. `undefined` for the others. */
        itemIndicator: styled(
          select.itemIndicator,
          "mr-1.5 mb-0.5 ml-2.5 h-[9px] w-[5px] shrink-0 rotate-45 border-r-[1.5px] border-b-[1.5px] border-brand"
        ),
        /** A checkbox in front of an option's label, for a `multiple` select. */
        itemCheckbox: <B extends View.PartTarget<"span">>(element: B): ReturnType<B["attr"]> =>
          layout(
            "grid size-[15px] shrink-0 place-items-center rounded-xs border border-input bg-background transition-colors",
            "duration-150 in-data-[selected]:border-brand in-data-[selected]:bg-brand",
            "in-data-[selected]:before:mb-0.5 in-data-[selected]:before:h-2 in-data-[selected]:before:w-1",
            "in-data-[selected]:before:rotate-45 in-data-[selected]:before:border-r-[1.5px]",
            "in-data-[selected]:before:border-b-[1.5px] in-data-[selected]:before:border-brand-foreground"
          )(element).attr("aria-hidden", "true"),
        groupLabel: styled(select.groupLabel, "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground"),
        separator: styled(select.separator, "-mx-1 my-1 h-px bg-border"),
        /** Shown while the list can scroll up. Hovering it scrolls. Needs `list`. */
        scrollUpArrow: keptMounted(styled(
          select.scrollUpArrow,
          scrollArrow,
          "top-0 before:translate-y-0.5 before:border-t-[1.5px] before:border-l-[1.5px]"
        )),
        /** Shown while the list can scroll down. Hovering it scrolls. Needs `list`. */
        scrollDownArrow: keptMounted(styled(
          select.scrollDownArrow,
          scrollArrow,
          "bottom-0 before:-translate-y-0.5 before:border-r-[1.5px] before:border-b-[1.5px]"
        ))
      })
    })
  }
})

/** What a `Select`'s `view` closure receives. */
export type SelectParts = Component.Headless.Parts<typeof Select>
