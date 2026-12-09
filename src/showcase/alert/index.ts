import type { Showcase } from "#lib/showcase"
import source from "../../ui/alert.ts?code"
import { AlertBasic } from "./examples/AlertBasic.ts"
import alertBasicCode from "./examples/AlertBasic.ts?code"
import { AlertDestructiveForm } from "./examples/AlertDestructiveForm.ts"
import alertDestructiveFormCode from "./examples/AlertDestructiveForm.ts?code"
import { AlertDismissible } from "./examples/AlertDismissible.ts"
import alertDismissibleCode from "./examples/AlertDismissible.ts?code"
import { AlertVariants } from "./examples/AlertVariants.ts"
import alertVariantsCode from "./examples/AlertVariants.ts?code"
import { AlertWithActions } from "./examples/AlertWithActions.ts"
import alertWithActionsCode from "./examples/AlertWithActions.ts?code"

export const showcase: Showcase = {
  slug: "alert",
  name: "Alert",
  kind: "element",
  description: "A callout in the page with an icon, a title, a description and optional actions.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "An icon, a title and a description.", code: alertBasicCode, render: (h) => AlertBasic(h, {}) },
    { id: "variants", title: "Variants", description: "Default, info, success, warning and destructive.", code: alertVariantsCode, render: (h) => AlertVariants(h, {}) },
    { id: "with-actions", title: "With actions", description: "Buttons below the description that answer the alert.", code: alertWithActionsCode, render: (h) => AlertWithActions(h, {}) },
    { id: "dismissible", title: "Dismissible", description: "A close button; the Model keeps which alerts were dismissed.", code: alertDismissibleCode, render: (h) => AlertDismissible(h, {}) },
    { id: "error", title: "Error with retry", description: "A destructive alert announced to screen readers, with a retry button.", code: alertDestructiveFormCode, render: (h) => AlertDestructiveForm(h, {}) }
  ]
}
