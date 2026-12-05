import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DatePicker as KitDatePicker, DatePickerEvents, DatePickerProps as KitDatePickerProps } from "@effect/ui-kit"
import { type DateTime, Schema } from "effect"
import { layout, styled } from "#lib/cn"
import { CalendarGrid, CalendarHeader, styleCalendarParts } from "#ui/calendar"
import { dateFieldInputClass } from "#ui/date-field"

/** The kit's DatePicker props, and the input's `size`. */
const DatePickerProps = Schema.Struct({
  ...KitDatePickerProps.fields,
  size: Schema.optional(Schema.Literals(["sm", "default", "lg"]))
})
export type DatePickerProps = typeof DatePickerProps.Type

// The calendar icon is drawn as a mask, so the trigger needs no children.
const triggerClass = "absolute end-1 inline-grid size-6.5 place-items-center rounded-sm text-muted-foreground " +
  "transition-colors duration-150 hover:bg-accent hover:text-foreground " +
  "data-[popup-open]:bg-accent data-[popup-open]:text-foreground " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:hover:bg-transparent " +
  "before:size-4 before:bg-current " +
  "before:[mask:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cpath%20d=%27M8%202v4M16%202v4M3%2010h18M5%204h14a2%202%200%200%201%202%202v14a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2V6a2%202%200%200%201%202-2z%27/%3E%3C/svg%3E)_center/contain_no-repeat]"

/**
 * The kit's DatePicker with every part styled, the calendar's as
 * `#ui/calendar` draws them. It takes the same props and emits the same
 * events. `DatePickerCalendar` draws the calendar inside the popup.
 */
export const DatePicker = Html.component({
  name: "DatePicker",
  props: DatePickerProps,
  model: Schema.Struct({}),
  message: DatePickerEvents,
  events: DatePickerEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitDatePicker, {
      props,
      onEmit: (event) => event,
      parts: (datePicker) => ({
        ...styleCalendarParts(datePicker, { variant: "ghost" }),
        size,
        /**
         * The box around the input and the trigger. Inside a `Field`, it can be
         * the `focusWithin` wrapper: `datePicker.control(field.focusWithin(h.div))`.
         */
        control: layout("relative inline-flex w-44 items-center"),
        /** The typed date, with room for the trigger. Inside a `Field`, pass `field.member(h.input)`. */
        input: <B extends View.PartTarget<"input">>(element: B): ReturnType<B["attr"]> =>
          styled(datePicker.input, dateFieldInputClass(size), "w-full pe-9")(element).attr(
            "placeholder",
            datePicker.pattern
          ),
        /** The calendar button at the end of the input. */
        trigger: styled(datePicker.trigger, triggerClass),
        positioner: styled(datePicker.positioner, "z-50"),
        /** Name it with `.attr("aria-label", ...)`. */
        popup: styled(
          datePicker.popup,
          "flex origin-[var(--transform-origin)] gap-3 rounded-lg border bg-popover p-3 shadow-float outline-none " +
            "transition-[opacity,scale] duration-150 starting:scale-95 starting:opacity-0"
        )
      })
    })
  }
})

/** What a `DatePicker`'s `view` closure receives. */
export type DatePickerParts = Component.Headless.Parts<typeof DatePicker>

/** The calendar of the popup: its root, header and grid. */
export const DatePickerCalendar = <Msg>(
  h: Html.H<Msg>,
  datePicker: DatePickerParts,
  options: { readonly unavailable?: ((date: DateTime.Utc) => boolean) | undefined } = {}
) =>
  datePicker.root(h.div).children(
    CalendarHeader(h, datePicker),
    CalendarGrid(h, datePicker, { unavailable: options.unavailable })
  )
