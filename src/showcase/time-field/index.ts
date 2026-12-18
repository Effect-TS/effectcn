import type { Showcase } from "#lib/showcase"
import source from "../../ui/time-field.ts?code"
import { TimeFieldBasic } from "./examples/TimeFieldBasic.ts"
import timeFieldBasicCode from "./examples/TimeFieldBasic.ts?code"
import { TimeFieldDisabled } from "./examples/TimeFieldDisabled.ts"
import timeFieldDisabledCode from "./examples/TimeFieldDisabled.ts?code"
import { TimeFieldHourCycle } from "./examples/TimeFieldHourCycle.ts"
import timeFieldHourCycleCode from "./examples/TimeFieldHourCycle.ts?code"
import { TimeFieldLabelled } from "./examples/TimeFieldLabelled.ts"
import timeFieldLabelledCode from "./examples/TimeFieldLabelled.ts?code"
import { TimeFieldLocales } from "./examples/TimeFieldLocales.ts"
import timeFieldLocalesCode from "./examples/TimeFieldLocales.ts?code"
import { TimeFieldRange } from "./examples/TimeFieldRange.ts"
import timeFieldRangeCode from "./examples/TimeFieldRange.ts?code"
import { TimeFieldSeconds } from "./examples/TimeFieldSeconds.ts"
import timeFieldSecondsCode from "./examples/TimeFieldSeconds.ts?code"
import { TimeFieldSizes } from "./examples/TimeFieldSizes.ts"
import timeFieldSizesCode from "./examples/TimeFieldSizes.ts?code"

export const showcase: Showcase = {
  slug: "time-field",
  name: "TimeField",
  description: "A text input that formats and parses a time of day for a locale and commits it on blur or Enter.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Type a time such as 9:05 pm or 21:05 and press Enter or leave the field. Text that doesn't parse reverts.",
      code: timeFieldBasicCode,
      render: (h) => TimeFieldBasic(h, {})
    },
    {
      id: "hour-cycle",
      title: "12-hour and 24-hour",
      description: "hourCycle overrides the locale's clock. Both fields share one value.",
      code: timeFieldHourCycleCode,
      render: (h) => TimeFieldHourCycle(h, {})
    },
    {
      id: "locales",
      title: "Locale formats",
      description: "One time, four locales, each with its own separators and day-period labels.",
      code: timeFieldLocalesCode,
      render: (h) => TimeFieldLocales(h, {})
    },
    {
      id: "seconds",
      title: "With seconds",
      description: "seconds shows and accepts hh:mm:ss; without it, text with seconds is rejected.",
      code: timeFieldSecondsCode,
      render: (h) => TimeFieldSeconds(h, {})
    },
    {
      id: "labelled",
      title: "Label, description and error",
      description: "Inside a Field, which names the input and shows the app's own rule: opening hours.",
      code: timeFieldLabelledCode,
      render: (h) => TimeFieldLabelled(h, {})
    },
    {
      id: "range",
      title: "Start and end",
      description: "Two fields for a meeting. TimeOfDay values are strings that sort in time order.",
      code: timeFieldRangeCode,
      render: (h) => TimeFieldRange(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      code: timeFieldSizesCode,
      render: (h) => TimeFieldSizes(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "Disabled submits nothing; read-only stays focusable and selectable but commits nothing.",
      code: timeFieldDisabledCode,
      render: (h) => TimeFieldDisabled(h, {})
    }
  ],
  parts: [
    {
      name: "input",
      description: "The <input>. The kit wraps it in a display: contents span that also holds the hidden form input."
    },
    { name: "pattern", description: "Value: the locale's pattern, such as hh:mm am, for a placeholder or hint." },
    { name: "value, inputValue", description: "Values: the TimeOfDay and the text the input shows." },
    { name: "disabled, readOnly, required", description: "Values: the props, as booleans." }
  ],
  props: [
    { name: "value", type: "TimeOfDay | null", description: "The time, such as \"09:30\", or null for an empty field." },
    { name: "locale", type: "string | string[]", description: "Formats, parses and derives pattern." },
    {
      name: "hourCycle",
      type: "\"h12\" | \"h23\"",
      description: "12-hour text with AM/PM, or 24-hour text. The locale's when left out."
    },
    { name: "seconds", type: "boolean", description: "Shows and accepts seconds." },
    { name: "name", type: "string", description: "Adds a hidden input that submits the TimeOfDay, \"\" when empty." },
    { name: "form", type: "string", description: "The id of the form that submits it, when outside one." },
    { name: "disabled", type: "boolean", description: "Disables both inputs and commits nothing." },
    { name: "readOnly", type: "boolean", description: "Focusable and selectable, but commits nothing." },
    { name: "required", type: "boolean", description: "Sets the native required attribute." }
  ],
  events: [
    {
      name: "Committed",
      description: "{ time }: blur or Enter with a parsed time that differs from value. Empty text commits null."
    }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "On input: the field is disabled." },
    { name: "data-readonly", description: "On input: the field is read-only." },
    { name: "data-required", description: "On input: the field is required." },
    { name: "data-invalid", description: "On input, from an enclosing Field whose invalid is true." }
  ]
}
