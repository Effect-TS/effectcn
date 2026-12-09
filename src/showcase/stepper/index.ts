import type { Showcase } from "#lib/showcase"
import source from "../../ui/stepper.ts?code"
import { StepperBasic } from "./examples/StepperBasic.ts"
import stepperBasicCode from "./examples/StepperBasic.ts?code"
import { StepperCheckout } from "./examples/StepperCheckout.ts"
import stepperCheckoutCode from "./examples/StepperCheckout.ts?code"
import { StepperClickable } from "./examples/StepperClickable.ts"
import stepperClickableCode from "./examples/StepperClickable.ts?code"
import { StepperStatuses } from "./examples/StepperStatuses.ts"
import stepperStatusesCode from "./examples/StepperStatuses.ts?code"
import { StepperVertical } from "./examples/StepperVertical.ts"
import stepperVerticalCode from "./examples/StepperVertical.ts?code"

export const showcase: Showcase = {
  slug: "stepper",
  name: "Stepper",
  kind: "element",
  description: "Numbered steps that show where someone is in a multi-step task.",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "The current step lives in the Model; Back and Next move it.",
      code: stepperBasicCode,
      render: (h) => StepperBasic(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "Steps stacked, with the current step's content under it.",
      code: stepperVerticalCode,
      render: (h) => StepperVertical(h, {})
    },
    {
      id: "clickable",
      title: "Clickable steps",
      description: "Steps are buttons that jump to any step already reached.",
      code: stepperClickableCode,
      render: (h) => StepperClickable(h, {})
    },
    {
      id: "statuses",
      title: "Statuses",
      description: "Complete, failed and upcoming steps of a pipeline.",
      code: stepperStatusesCode,
      render: (h) => StepperStatuses(h, {})
    },
    {
      id: "checkout",
      title: "Checkout form",
      description: "Each step checks its field before moving on, and marks itself failed until it's fixed.",
      code: stepperCheckoutCode,
      render: (h) => StepperCheckout(h, {})
    }
  ]
}
