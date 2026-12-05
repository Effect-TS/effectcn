import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { FileDrop } from "#ui/file-drop"

export const FileDropDisabled = Html.component({
  name: "FileDropDisabled",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    FileDrop(h, {
      // Disabled still takes the drop, so the browser doesn't open the file in the tab.
      props: { disabled: true },
      view: (fileDrop) =>
        fileDrop.root(h.div.class("mx-auto max-w-sm")).children(
          fileDrop.title(h.p).children("Uploads are closed. ", fileDrop.trigger(h.button).children("Browse")),
          fileDrop.hint(h.p).children("The storage quota is used up")
        )
    })
})
