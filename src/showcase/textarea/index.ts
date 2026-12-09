import type { Showcase } from "#lib/showcase"
import source from "../../ui/textarea.ts?code"
import { TextareaAutoResize } from "./examples/TextareaAutoResize.ts"
import textareaAutoResizeCode from "./examples/TextareaAutoResize.ts?code"
import { TextareaBasic } from "./examples/TextareaBasic.ts"
import textareaBasicCode from "./examples/TextareaBasic.ts?code"
import { TextareaCounter } from "./examples/TextareaCounter.ts"
import textareaCounterCode from "./examples/TextareaCounter.ts?code"
import { TextareaSizes } from "./examples/TextareaSizes.ts"
import textareaSizesCode from "./examples/TextareaSizes.ts?code"
import { TextareaStates } from "./examples/TextareaStates.ts"
import textareaStatesCode from "./examples/TextareaStates.ts?code"

export const showcase: Showcase = {
  slug: "textarea",
  name: "Textarea",
  kind: "element",
  description: "A native multi-line text field with the input's look.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "The value lives in the Model.", code: textareaBasicCode, render: (h) => TextareaBasic(h, {}) },
    { id: "sizes", title: "Sizes", description: "Small, default and large.", code: textareaSizesCode, render: (h) => TextareaSizes(h, {}) },
    { id: "states", title: "Disabled, read-only and invalid", description: "Native attributes and aria-invalid set the look.", code: textareaStatesCode, render: (h) => TextareaStates(h, {}) },
    { id: "auto-resize", title: "Auto-resize", description: "Grows with its text up to a maximum height.", code: textareaAutoResizeCode, render: (h) => TextareaAutoResize(h, {}) },
    { id: "counter", title: "With label and counter", description: "In a field, with a description and the characters left.", code: textareaCounterCode, render: (h) => TextareaCounter(h, {}) }
  ]
}
