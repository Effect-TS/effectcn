import type { Showcase } from "#lib/showcase"
import source from "../../ui/kbd.ts?code"
import { KbdBasic } from "./examples/KbdBasic.ts"
import kbdBasicCode from "./examples/KbdBasic.ts?code"
import { KbdInButton } from "./examples/KbdInButton.ts"
import kbdInButtonCode from "./examples/KbdInButton.ts?code"
import { KbdShortcutList } from "./examples/KbdShortcutList.ts"
import kbdShortcutListCode from "./examples/KbdShortcutList.ts?code"
import { KbdSizes } from "./examples/KbdSizes.ts"
import kbdSizesCode from "./examples/KbdSizes.ts?code"

export const showcase: Showcase = {
  slug: "kbd",
  name: "Kbd",
  kind: "element",
  description: "A keyboard key or shortcut, drawn inline with text.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "Keys inside a sentence.", code: kbdBasicCode, render: (h) => KbdBasic(h, {}) },
    { id: "sizes", title: "Sizes", description: "Small, default and large.", code: kbdSizesCode, render: (h) => KbdSizes(h, {}) },
    {
      id: "shortcut-list",
      title: "Shortcut list",
      description: "A reference of an app's shortcuts.",
      code: kbdShortcutListCode,
      render: (h) => KbdShortcutList(h, {})
    },
    {
      id: "in-button",
      title: "In a button",
      description: "A search button that shows its shortcut.",
      code: kbdInButtonCode,
      render: (h) => KbdInButton(h, {})
    }
  ]
}
