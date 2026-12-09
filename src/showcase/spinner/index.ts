import type { Showcase } from "#lib/showcase"
import source from "../../ui/spinner.ts?code"
import { SpinnerBasic } from "./examples/SpinnerBasic.ts"
import spinnerBasicCode from "./examples/SpinnerBasic.ts?code"
import { SpinnerInButton } from "./examples/SpinnerInButton.ts"
import spinnerInButtonCode from "./examples/SpinnerInButton.ts?code"
import { SpinnerInline } from "./examples/SpinnerInline.ts"
import spinnerInlineCode from "./examples/SpinnerInline.ts?code"
import { SpinnerOverlay } from "./examples/SpinnerOverlay.ts"
import spinnerOverlayCode from "./examples/SpinnerOverlay.ts?code"
import { SpinnerSizes } from "./examples/SpinnerSizes.ts"
import spinnerSizesCode from "./examples/SpinnerSizes.ts?code"

export const showcase: Showcase = {
  slug: "spinner",
  name: "Spinner",
  kind: "element",
  description: "A turning ring that tells people and screen readers something is loading.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "The current colour, brand and muted.", code: spinnerBasicCode, render: (h) => SpinnerBasic(h, {}) },
    { id: "sizes", title: "Sizes", description: "From extra small to extra large.", code: spinnerSizesCode, render: (h) => SpinnerSizes(h, {}) },
    { id: "in-button", title: "In a button", description: "Shown while an action runs, with the label saying what's happening.", code: spinnerInButtonCode, render: (h) => SpinnerInButton(h, {}) },
    { id: "inline", title: "Inline with text", description: "Next to a line of text and in a list of uploads.", code: spinnerInlineCode, render: (h) => SpinnerInline(h, {}) },
    { id: "overlay", title: "Loading overlay", description: "Covers a panel while its data refreshes.", code: spinnerOverlayCode, render: (h) => SpinnerOverlay(h, {}) }
  ]
}
