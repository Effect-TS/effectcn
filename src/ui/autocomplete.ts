import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Autocomplete as KitAutocomplete, AutocompleteEvents, AutocompleteProps as KitAutocompleteProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const iconButton =
  "grid size-6 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors duration-150 " +
  "hover:bg-accent hover:text-foreground data-[disabled]:pointer-events-none [&_svg]:size-3.5"

const cross = cn(
  "before:col-start-1 before:row-start-1 before:h-[1.25px] before:w-[11px] before:rotate-45 before:rounded-full before:bg-current",
  "after:col-start-1 after:row-start-1 after:h-[1.25px] after:w-[11px] after:-rotate-45 after:rounded-full after:bg-current"
)

const inputGroups = {
  default: "min-h-8.5 w-64 rounded-md border border-input bg-background pr-1 shadow-sm " +
    "transition-[border-color,box-shadow] duration-150 " +
    "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/15",
  command: "h-10 w-full border-b pr-2"
} as const

const AutocompleteVariant = Schema.Literals(["default", "command"])
export type AutocompleteVariant = typeof AutocompleteVariant.Type

/** The kit's Autocomplete props, and the input group's `variant`. */
const AutocompleteProps = Schema.Struct({ ...KitAutocompleteProps.fields, variant: Schema.optional(AutocompleteVariant) })
export type AutocompleteProps = typeof AutocompleteProps.Type

/**
 * The kit's Autocomplete with every part styled. It takes the same props and
 * emits the same events, so `autocomplete.inputGroup(h.div)` is the finished
 * box and a class on the element overrides the default one. `variant:
 * "command"` makes the input group the borderless row at the top of a `panel`.
 */
export const Autocomplete = Html.component({
  name: "Autocomplete",
  props: AutocompleteProps,
  model: Schema.Struct({}),
  message: AutocompleteEvents,
  events: AutocompleteEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitAutocomplete, {
      props,
      onEmit: (event) => event,
      parts: (autocomplete) => ({
        ...autocomplete,
        variant,
        label: styled(autocomplete.label, "mb-1.5 cursor-default text-[13px] leading-snug font-medium"),
        /** The box around the input and its buttons, which the popup is placed against. */
        inputGroup: styled(
          autocomplete.inputGroup,
          "flex items-center data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:bg-muted",
          inputGroups[variant]
        ),
        /** The text input. Chain `.attr("placeholder", ...)` and an `aria-label` when there is no label. */
        input: styled(
          autocomplete.input,
          "h-8 min-w-0 flex-1 bg-transparent px-3 text-[13px] text-foreground outline-none",
          "placeholder:text-muted-foreground disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden",
          "[[data-slot=autocomplete-search-icon]+&]:pl-2"
        ),
        /** The button that clears the text, drawn as a cross. `undefined` while the input is empty. */
        clear: styled(autocomplete.clear, iconButton, cross),
        /** A button that shows every suggestion. Put `icon` inside and give it an `aria-label`. */
        trigger: styled(autocomplete.trigger, iconButton),
        /** The chevron inside the trigger. */
        icon: styled(
          autocomplete.icon,
          "grid place-items-center before:size-[5px] before:-translate-y-px before:rotate-45",
          "before:border-r-[1.25px] before:border-b-[1.25px] before:border-current"
        ),
        positioner: styled(autocomplete.positioner, "outline-none"),
        /** The box under the input: as wide as the input group, at most 20rem tall. */
        popup: styled(
          autocomplete.popup,
          "box-border flex max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] min-w-48 flex-col",
          "max-w-[var(--available-width)] overflow-hidden rounded-lg border bg-popover text-[13px] text-foreground",
          "shadow-float outline-none",
          "origin-[var(--transform-origin)] transition-[opacity,scale] duration-150",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
        ),
        /** The scrolling list of suggestions. */
        list: styled(
          autocomplete.list,
          "min-h-0 flex-1 scroll-py-1 overflow-y-auto p-1 text-[13px] outline-none data-[empty]:p-0"
        ),
        /** One suggestion. Picking it puts its label in the input. */
        item: styled(
          autocomplete.item,
          "flex min-h-7.5 cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1 leading-snug",
          "select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
          "data-[disabled]:text-muted-foreground data-[disabled]:opacity-60"
        ),
        groupLabel: styled(autocomplete.groupLabel, "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground"),
        separator: styled(autocomplete.separator, "-mx-1 my-1 h-px bg-border"),
        /** The message shown while nothing matches. Its children are dropped while there are suggestions. */
        empty: styled(autocomplete.empty, "px-3 py-5 text-center text-[13px] text-muted-foreground empty:hidden"),
        /** A live region above the list, for a message such as a result count. */
        status: styled(autocomplete.status, "px-3 py-2.5 text-[13px] text-muted-foreground empty:hidden"),
        /** The card of an `inline` autocomplete: a command palette with the input on top and the list below. */
        panel: layout(
          "flex max-h-80 w-88 max-w-full flex-col overflow-hidden rounded-lg border bg-popover text-foreground shadow-sm"
        ),
        /** A keyboard shortcut at the end of an item, on a `<kbd>`. */
        shortcut: layout("font-sans text-xs tracking-widest text-muted-foreground")
      })
    })
  }
})

/** What an `Autocomplete`'s `view` closure receives. */
export type AutocompleteParts = Component.Headless.Parts<typeof Autocomplete>

/** A magnifier in front of the input. */
export const AutocompleteSearchIcon = <Msg>(h: Html.H<Msg>) =>
  h.span.attrs({ "aria-hidden": "true", "data-slot": "autocomplete-search-icon" }).class(
    "ml-3 grid shrink-0 place-items-center text-muted-foreground [&_svg]:size-3.5"
  ).children(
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
  )
