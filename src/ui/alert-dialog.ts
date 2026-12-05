import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { AlertDialogProps as KitAlertDialogProps, Dialog as KitDialog, DialogEvents } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const sizes = {
  sm: "w-full max-w-[340px]",
  default: "w-full max-w-[440px]"
} as const

const AlertDialogSize = Schema.Literals(["sm", "default"])
export type AlertDialogSize = typeof AlertDialogSize.Type

/** The kit's AlertDialog props, and the popup's `size`. */
const AlertDialogProps = Schema.Struct({ ...KitAlertDialogProps.fields, size: Schema.optional(AlertDialogSize) })
export type AlertDialogProps = typeof AlertDialogProps.Type

const alert = (node: View.ElementBuilder<any, any, any, any>) => node.attr("role", "alertdialog")

/**
 * The kit's AlertDialog with every part styled: a modal Dialog that a press
 * outside doesn't close, whose popup has the alertdialog role. It takes the
 * same props and emits the same events.
 */
export const AlertDialog = Html.component({
  name: "AlertDialog",
  props: AlertDialogProps,
  model: Schema.Struct({}),
  message: DialogEvents,
  events: DialogEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size = "default", ...props } = p.props
    return p.child(KitDialog, {
      // What the kit's AlertDialog fixes on the Dialog it renders.
      props: { ...props, modal: true, disablePointerDismissal: true, topLayer: true },
      onEmit: (event) => event,
      parts: (dialog) => {
        const popup: typeof dialog.popup = (element) => dialog.popup(element).forward(alert)
        return {
          ...dialog,
          size,
          /** The layer that dims the page. A press on it doesn't close an alert dialog. */
          backdrop: styled(
            dialog.backdrop,
            "fixed inset-0 bg-[color-mix(in_oklab,var(--shadow-color)_45%,transparent)] transition-opacity duration-200",
            "data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
          ),
          /** Centres the popup in the screen. */
          viewport: styled(dialog.viewport, "pointer-events-none fixed inset-0 grid place-items-center p-4"),
          /** The alert dialog's box, with the alertdialog role. */
          popup: styled(
            popup,
            "pointer-events-auto relative flex max-h-full flex-col gap-4 rounded-lg border bg-popover p-6 text-sm",
            "text-foreground shadow-float outline-none",
            "transition-[opacity,scale] duration-200 ease-out",
            "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
            "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            sizes[size]
          ),
          title: styled(dialog.title, "m-0 border-0 p-0 text-[16px] leading-snug font-semibold tracking-tight"),
          description: styled(
            dialog.description,
            "m-0 text-[13px] leading-normal text-muted-foreground",
            "[&_code]:rounded-xs [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs " +
              "[&_code]:text-foreground"
          ),
          header: layout("flex flex-col gap-1.5"),
          footer: layout("flex flex-wrap items-center justify-end gap-2")
        }
      }
    })
  }
})

/** What an `AlertDialog`'s `view` closure receives. */
export type AlertDialogParts = Component.Headless.Parts<typeof AlertDialog>
