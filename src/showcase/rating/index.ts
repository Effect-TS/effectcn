import type { Showcase } from "#lib/showcase"
import source from "../../ui/rating.ts?code"
import { RatingBasic } from "./examples/RatingBasic.ts"
import ratingBasicCode from "./examples/RatingBasic.ts?code"
import { RatingDisabled } from "./examples/RatingDisabled.ts"
import ratingDisabledCode from "./examples/RatingDisabled.ts?code"
import { RatingReadOnly } from "./examples/RatingReadOnly.ts"
import ratingReadOnlyCode from "./examples/RatingReadOnly.ts?code"
import { RatingReviewForm } from "./examples/RatingReviewForm.ts"
import ratingReviewFormCode from "./examples/RatingReviewForm.ts?code"
import { RatingSizes } from "./examples/RatingSizes.ts"
import ratingSizesCode from "./examples/RatingSizes.ts?code"
import { RatingWithLabel } from "./examples/RatingWithLabel.ts"
import ratingWithLabelCode from "./examples/RatingWithLabel.ts?code"

export const showcase: Showcase = {
  slug: "rating",
  name: "Rating",
  kind: "element",
  description: "A row of stars to pick a score with, or to show an average score.",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Click a star or use the arrow keys; hovering previews the score.",
      code: ratingBasicCode,
      render: (h) => RatingBasic(h, {})
    },
    {
      id: "read-only",
      title: "Average score",
      description: "A fractional score, each star filled to its share, with a review count.",
      code: ratingReadOnlyCode,
      render: (h) => RatingReadOnly(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Small, default and large.",
      code: ratingSizesCode,
      render: (h) => RatingSizes(h, {})
    },
    {
      id: "with-label",
      title: "With a label",
      description: "Each star has a word for its score, shown beside the row.",
      code: ratingWithLabelCode,
      render: (h) => RatingWithLabel(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "A disabled rating, and a read-only one that stays focusable.",
      code: ratingDisabledCode,
      render: (h) => RatingDisabled(h, {})
    },
    {
      id: "review-form",
      title: "In a review form",
      description: "The rating is required; submitting without one shows an error.",
      code: ratingReviewFormCode,
      render: (h) => RatingReviewForm(h, {})
    }
  ]
}
