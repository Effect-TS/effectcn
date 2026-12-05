import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Form as KitForm, FormEvents } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const status = layout("text-xs text-muted-foreground")

/**
 * The kit's Form with its parts styled. It emits the same `Submitted` event:
 * draw `form.root(h.form)` with the fields and `form.actions(h.div)` in it.
 * After a submit it focuses its first invalid control.
 */
export const Form = Html.component({
  name: "Form",
  model: Schema.Struct({}),
  message: FormEvents,
  events: FormEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) =>
    p.child(KitForm, {
      onEmit: (event) => event,
      parts: (form) => ({
        ...form,
        /** The `<form>`: a column of fields. */
        root: styled(form.root, "flex w-full max-w-90 flex-col gap-4"),
        /** The row for the submit button and a `status`. */
        actions: layout("flex items-center gap-3 pt-1"),
        /** A polite note beside the submit button, such as "Saved". */
        status: <B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
          status(element).attr("role", "status")
      })
    })
})

/** What a `Form`'s `view` closure receives. */
export type FormParts = Component.Headless.Parts<typeof Form>
