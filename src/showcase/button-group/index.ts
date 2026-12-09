import type { Showcase } from "#lib/showcase"
import source from "../../ui/button-group.ts?code"
import { ButtonGroupBasic } from "./examples/ButtonGroupBasic.ts"
import buttonGroupBasicCode from "./examples/ButtonGroupBasic.ts?code"
import { ButtonGroupDirections } from "./examples/ButtonGroupDirections.ts"
import buttonGroupDirectionsCode from "./examples/ButtonGroupDirections.ts?code"
import { ButtonGroupSplit } from "./examples/ButtonGroupSplit.ts"
import buttonGroupSplitCode from "./examples/ButtonGroupSplit.ts?code"
import { ButtonGroupToolbar } from "./examples/ButtonGroupToolbar.ts"
import buttonGroupToolbarCode from "./examples/ButtonGroupToolbar.ts?code"
import { ButtonGroupWithInput } from "./examples/ButtonGroupWithInput.ts"
import buttonGroupWithInputCode from "./examples/ButtonGroupWithInput.ts?code"
import { ButtonGroupWithSeparator } from "./examples/ButtonGroupWithSeparator.ts"
import buttonGroupWithSeparatorCode from "./examples/ButtonGroupWithSeparator.ts?code"

export const showcase: Showcase = {
  slug: "button-group",
  name: "ButtonGroup",
  kind: "element",
  description: "Joins related buttons, inputs and text into one control with shared borders.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "Outline buttons that share their borders.", code: buttonGroupBasicCode, render: (h) => ButtonGroupBasic(h, {}) },
    { id: "orientation", title: "Orientation", description: "A vertical group and a horizontal one.", code: buttonGroupDirectionsCode, render: (h) => ButtonGroupDirections(h, {}) },
    { id: "with-separator", title: "With separator", description: "Lines between filled buttons.", code: buttonGroupWithSeparatorCode, render: (h) => ButtonGroupWithSeparator(h, {}) },
    { id: "with-input", title: "With input", description: "Text, an input and a button in one row.", code: buttonGroupWithInputCode, render: (h) => ButtonGroupWithInput(h, {}) },
    { id: "split", title: "Split button", description: "A main action and a menu of the others.", code: buttonGroupSplitCode, render: (h) => ButtonGroupSplit(h, {}) },
    { id: "toolbar", title: "Toolbar", description: "Groups of toggles and actions for an editor.", code: buttonGroupToolbarCode, render: (h) => ButtonGroupToolbar(h, {}) }
  ]
}
