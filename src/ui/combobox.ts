import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox as KitCombobox, ComboboxEvents, ComboboxProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const iconButton =
  "grid size-6 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors duration-150 " +
  "hover:bg-accent hover:text-foreground data-[disabled]:pointer-events-none [&_svg]:size-3.5"

const cross = cn(
  "before:col-start-1 before:row-start-1 before:h-[1.25px] before:w-[11px] before:rotate-45 before:rounded-full before:bg-current",
  "after:col-start-1 after:row-start-1 after:h-[1.25px] after:w-[11px] after:-rotate-45 after:rounded-full after:bg-current"
)

const smallCross = cn(
  "before:col-start-1 before:row-start-1 before:h-px before:w-[9.5px] before:rotate-45 before:rounded-full before:bg-current",
  "after:col-start-1 after:row-start-1 after:h-px after:w-[9.5px] after:-rotate-45 after:rounded-full after:bg-current"
)

const chevron =
  "grid place-items-center before:size-[5px] before:-translate-y-px before:rotate-45 " +
  "before:border-r-[1.25px] before:border-b-[1.25px] before:border-current"

const chevrons = cn(
  "grid shrink-0 place-items-center gap-[2px] text-muted-foreground",
  "before:size-[4px] before:translate-y-px before:rotate-45 before:border-t-[1.25px] before:border-l-[1.25px] before:border-current",
  "after:size-[4px] after:-translate-y-px after:rotate-45 after:border-r-[1.25px] after:border-b-[1.25px] after:border-current"
)

/**
 * The kit's Combobox with every part styled. It takes the same props and
 * emits the same events, so `combobox.inputGroup(h.div)` is the finished box
 * and a class on the element overrides the default one. With `inputInPopup`
 * the trigger is a select-like button and the input is the popup's search row,
 * and with `multiple` the input fits in the chips.
 */
export const Combobox = Html.component({
  name: "Combobox",
  props: ComboboxProps,
  model: Schema.Struct({}),
  message: ComboboxEvents,
  events: ComboboxEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const props = p.props
    const inPopup = props.inputInPopup === true
    return p.child(KitCombobox, {
      props,
      onEmit: (event) => event,
      parts: (combobox) => ({
        ...combobox,
        /** The text above the input, or above the trigger with `inputInPopup`. */
        label: styled(combobox.label, "mb-1.5 cursor-default text-[13px] leading-snug font-medium"),
        /** The bordered box around the input and its buttons. The popup is placed against it. */
        inputGroup: styled(
          combobox.inputGroup,
          "flex min-h-8.5 w-60 items-center rounded-md border border-input bg-background pr-1 shadow-sm",
          "transition-[border-color,box-shadow] duration-150",
          "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/15",
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:bg-muted"
        ),
        /** The text input. Chain `.attr("placeholder", ...)` and an `aria-label` when there is no label. */
        input: styled(
          combobox.input,
          inPopup
            ? "h-9 min-w-0 flex-1 bg-transparent px-2 text-[13px] text-foreground outline-none placeholder:text-muted-foreground"
            : cn(
              "h-8 min-w-0 flex-1 bg-transparent px-3 text-[13px] text-foreground outline-none",
              "placeholder:text-muted-foreground disabled:cursor-not-allowed",
              props.multiple === true && "h-6 min-w-16 px-1"
            )
        ),
        /** The button that clears the text and the value, drawn as a cross. `undefined` while there is nothing to clear. */
        clear: styled(combobox.clear, iconButton, cross),
        /**
         * The chevron button at the end of the input group. Put `icon` inside.
         * With `inputInPopup`, the button that is the combobox: put `value` and `icon` inside.
         */
        trigger: styled(
          combobox.trigger,
          inPopup
            ? cn(
              "inline-flex h-8.5 w-56 items-center justify-between gap-2 rounded-md border border-input bg-background",
              "pr-2 pl-3 text-start text-[13px] whitespace-nowrap text-foreground shadow-sm select-none",
              "transition-colors duration-150 hover:bg-accent data-[popup-open]:bg-accent",
              "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:size-3.5"
            )
            : iconButton
        ),
        /** A chevron, or with `inputInPopup` an up-and-down chevron, drawn with CSS. */
        icon: styled(combobox.icon, inPopup ? chevrons : chevron),
        value: styled(combobox.value, "min-w-0 truncate data-[placeholder]:text-muted-foreground"),
        /** With `multiple`: the row of chips, with the input as its last child. Goes inside the input group. */
        chips: styled(combobox.chips, "flex min-w-0 flex-1 flex-wrap items-center gap-1 py-1 pl-1"),
        /** One selected value. Put its label and a `chipRemove` inside. */
        chip: styled(
          combobox.chip,
          "inline-flex h-6 cursor-default items-center gap-0.5 rounded-sm bg-secondary pr-0.5 pl-2 text-xs font-medium",
          "text-secondary-foreground outline-none select-none focus:bg-brand focus:text-brand-foreground",
          "data-[disabled]:opacity-60"
        ),
        /** A small cross in a chip. Give it an `aria-label`. */
        chipRemove: styled(
          combobox.chipRemove,
          "grid size-5 place-items-center rounded-xs text-current opacity-60 transition-opacity duration-150",
          "hover:opacity-100 [&_svg]:size-3",
          smallCross
        ),
        positioner: styled(combobox.positioner, "outline-none"),
        /** The box under the input: as wide as the input group, at most 20rem tall. */
        popup: styled(
          combobox.popup,
          "box-border flex max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] min-w-48 flex-col",
          "max-w-[var(--available-width)] overflow-hidden rounded-lg border bg-popover text-[13px] text-foreground",
          "shadow-float outline-none",
          "origin-[var(--transform-origin)] transition-[opacity,scale] duration-150",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
        ),
        /** With `inputInPopup`: the row at the top of the popup that holds `ComboboxSearchIcon` and the input. */
        search: layout("flex shrink-0 items-center border-b pl-3 text-muted-foreground [&_svg]:size-3.5"),
        /** The scrolling list of options. */
        list: styled(combobox.list, "min-h-0 flex-1 scroll-py-1 overflow-y-auto p-1 outline-none data-[empty]:p-0"),
        /** One option. Put its label and an `itemIndicator` inside. */
        item: styled(
          combobox.item,
          "flex min-h-7.5 cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1 leading-snug",
          "select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
          "data-[selected]:font-medium data-[disabled]:text-muted-foreground data-[disabled]:opacity-60"
        ),
        /** The tick of a selected option. `undefined` for the others. */
        itemIndicator: styled(
          combobox.itemIndicator,
          "mr-1.5 mb-0.5 ml-2.5 h-[9px] w-[5px] shrink-0 rotate-45 border-r-[1.5px] border-b-[1.5px] border-brand"
        ),
        groupLabel: styled(combobox.groupLabel, "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground"),
        separator: styled(combobox.separator, "-mx-1 my-1 h-px bg-border"),
        /** The message shown while no option matches. Its children are dropped while there are options. */
        empty: styled(combobox.empty, "px-3 py-5 text-center text-muted-foreground empty:hidden"),
        /** A live region above the list, for a message such as "Searching…". */
        status: styled(combobox.status, "px-3 py-2.5 text-muted-foreground empty:hidden"),
        /** A spinner for the input group while results load. */
        spinner: <B extends View.PartTarget<"span">>(element: B): ReturnType<B["attr"]> =>
          layout(
            "mx-1.5 size-3.5 shrink-0 animate-spin rounded-full border-2 border-muted-foreground border-r-transparent"
          )(element).attr("aria-hidden", "true")
      })
    })
  }
})

/** What a `Combobox`'s `view` closure receives. */
export type ComboboxParts = Component.Headless.Parts<typeof Combobox>

/** The magnifier in front of the input in the `search` row. */
export const ComboboxSearchIcon = <Msg>(h: Html.H<Msg>) =>
  h.el("svg")
    .attrs({
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    })
    .children(h.el("path").attr("d", "M21 21l-4.3-4.3M11 18a7 7 0 100-14 7 7 0 000 14z"))
