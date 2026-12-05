import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Dialog as KitDialog, DialogEvents, DialogProps as KitDialogProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const sizes = {
  sm: "w-full max-w-[340px]",
  default: "w-full max-w-[440px]",
  lg: "w-full max-w-[680px]",
  full: "h-full w-full rounded-none border-0 data-[ending-style]:translate-y-4 data-[starting-style]:translate-y-4 " +
    "data-[ending-style]:scale-100 data-[starting-style]:scale-100"
} as const

const DialogSize = Schema.Literals(["sm", "default", "lg", "full"])
export type DialogSize = typeof DialogSize.Type

/** The kit's Dialog props, and the popup's `size`. */
const DialogProps = Schema.Struct({ ...KitDialogProps.fields, size: Schema.optional(DialogSize) })
export type DialogProps = typeof DialogProps.Type

const closeButton = cn(
  "absolute top-3.5 right-3.5 grid size-7 place-items-center rounded-sm text-muted-foreground",
  "transition-colors duration-150 hover:bg-accent hover:text-foreground",
  "before:col-start-1 before:row-start-1 before:h-[1.5px] before:w-[13px] before:rotate-45 before:rounded-full before:bg-current",
  "after:col-start-1 after:row-start-1 after:h-[1.5px] after:w-[13px] after:-rotate-45 after:rounded-full after:bg-current"
)

/**
 * The kit's Dialog with every part styled. It takes the same props and emits
 * the same events, so `dialog.popup(h.div)` is the finished box and a class on
 * the element overrides the default one.
 */
export const Dialog = Html.component({
  name: "Dialog",
  props: DialogProps,
  model: Schema.Struct({}),
  message: DialogEvents,
  events: DialogEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitDialog, {
      props,
      onEmit: (event) => event,
      parts: (dialog) => ({
        ...dialog,
        size,
        /** The layer that dims the page. Leave it out of a non-modal dialog. */
        backdrop: styled(
          dialog.backdrop,
          "fixed inset-0 bg-[color-mix(in_oklab,var(--shadow-color)_45%,transparent)] transition-opacity duration-200",
          "data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        ),
        /** Centres the popup in the screen. Presses pass through it to the backdrop or the page. */
        viewport: styled(
          dialog.viewport,
          "pointer-events-none fixed inset-0 grid place-items-center",
          size === "full" ? "p-0" : "p-4"
        ),
        /** The dialog's box. With another dialog open inside it, it steps back. */
        popup: styled(
          dialog.popup,
          "pointer-events-auto relative flex max-h-full flex-col gap-4 rounded-lg border bg-popover p-6 text-sm",
          "text-foreground shadow-float outline-none",
          "transition-[opacity,scale,translate,filter] duration-200 ease-out",
          "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
          "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
          "data-[nested-dialog-open]:-translate-y-[calc(14px*var(--nested-dialogs))]",
          "data-[nested-dialog-open]:scale-[calc(1-0.05*var(--nested-dialogs))]",
          "data-[nested-dialog-open]:brightness-95",
          sizes[size]
        ),
        title: styled(dialog.title, "m-0 border-0 p-0 text-[16px] leading-snug font-semibold tracking-tight"),
        description: styled(dialog.description, "m-0 text-[13px] leading-normal text-muted-foreground"),
        header: layout("flex flex-col gap-1.5 pr-6"),
        /** The content between the header and the footer. */
        body: layout("flex flex-col gap-3 text-[13px]"),
        /** A body that scrolls when the dialog is taller than the screen. */
        scrollBody: layout(
          "-mx-6 flex min-h-0 flex-col gap-3 overflow-y-auto border-y px-6 py-4 text-[13px] text-muted-foreground"
        ),
        footer: layout("flex flex-wrap items-center justify-end gap-2"),
        /** The small close button in the popup's corner. Chain `.attr("aria-label", ...)` to rename it. */
        closeIcon: <B extends View.PartTarget<"button">>(element: B): ReturnType<B["attr"]> =>
          styled(dialog.close, closeButton)(element).attr("aria-label", "Close")
      })
    })
  }
})

/** What a `Dialog`'s `view` closure receives. */
export type DialogParts = Component.Headless.Parts<typeof Dialog>
