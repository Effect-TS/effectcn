import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { FileDrop as KitFileDrop, FileDropEvents, FileDropProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"
import { type ButtonSize, type ButtonVariant, buttonVariants } from "#ui/button"

/**
 * The kit's FileDrop with every part styled. It takes the same props and
 * emits the same events: `fileDrop.root(h.div)` is the dashed drop zone, with
 * `fileDrop.trigger(h.button)` in its text, and `fileDrop.button(h.button)`
 * is a compact zone and trigger in one button.
 */
export const FileDrop = Html.component({
  name: "FileDrop",
  props: FileDropProps,
  model: Schema.Struct({}),
  message: FileDropEvents,
  events: FileDropEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) =>
    p.child(KitFileDrop, {
      props: p.props,
      onEmit: (event) => event,
      parts: (fileDrop) => ({
        ...fileDrop,
        /** The drop zone: a dashed box that fills with the brand wash while files are dragged over it. */
        root: styled(
          fileDrop.root,
          "group flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-input " +
            "bg-background px-6 py-8 text-center transition-colors duration-150 " +
            "data-[drag-over]:border-brand data-[drag-over]:bg-brand-wash " +
            "data-[disabled]:cursor-not-allowed data-[disabled]:bg-muted data-[disabled]:opacity-60"
        ),
        /** A round badge for an icon at the top of the zone. */
        icon: layout(
          "mb-1 inline-grid size-9 place-items-center rounded-full bg-muted text-muted-foreground " +
            "group-data-[drag-over]:text-brand [&_svg]:size-4.5"
        ),
        title: layout("m-0 text-[13px] font-medium text-foreground"),
        hint: layout("m-0 text-xs text-muted-foreground"),
        /** The button that opens the browser's file picker, as a link inside the zone's text. */
        trigger: styled(
          fileDrop.trigger,
          "rounded-xs p-0 font-medium text-foreground underline decoration-muted-foreground/50 underline-offset-4 " +
            "transition-colors duration-150 hover:decoration-current " +
            "data-[disabled]:cursor-not-allowed data-[disabled]:hover:decoration-muted-foreground/50"
        ),
        /** Zone and trigger on one button: press it to browse, or drop files on it. An outline button by default. */
        // Not `styled`: it applies two kit parts, the zone and the trigger, to one element.
        button: <B extends View.PartTarget<"button">>(
          element: B,
          options: { readonly variant?: ButtonVariant | undefined; readonly size?: ButtonSize | undefined } = {}
        ): ReturnType<B["attr"]> =>
          fileDrop.root(
            styled(
              fileDrop.trigger,
              buttonVariants({
                variant: options.variant ?? "outline",
                size: options.size,
                class: "data-[drag-over]:border-brand data-[drag-over]:bg-brand-wash"
              })
            )(element)
          )
      })
    })
})

/** What a `FileDrop`'s `view` closure receives. */
export type FileDropParts = Component.Headless.Parts<typeof FileDrop>
