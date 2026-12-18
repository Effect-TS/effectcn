import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { RadioGroup } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { inputVariants } from "#ui/input"
import { RatingDisplay, RatingRoot, RatingStar, ratingItems } from "#ui/rating"

const RatingReviewFormMessage = UiSchema.TaggedEnum({
  PickedRating: { value: Schema.String },
  UpdatedReview: { value: Schema.String },
  SubmittedReview: {},
  PressedEditReview: {}
})

const items = ratingItems()

export const RatingReviewForm = Html.component({
  name: "RatingReviewForm",
  model: Schema.Struct({
    rating: Schema.NullOr(Schema.Number),
    review: Schema.String,
    missingRating: Schema.Boolean,
    submitted: Schema.Boolean
  }),
  message: RatingReviewFormMessage
}).make({
  init: () => ({ rating: null, review: "", missingRating: false, submitted: false }),
  update: {
    PickedRating: ($, { value }) => $.evolve({ rating: Number(value), missingRating: false }),
    UpdatedReview: ($, { value }) => $.evolve({ review: value }),
    SubmittedReview: ($) =>
      $.model.rating === null ? $.evolve({ missingRating: true }) : $.evolve({ submitted: true }),
    PressedEditReview: ($) => $.evolve({ submitted: false })
  },
  view: (h, model) =>
    model.submitted
      ? h.div.class("grid w-full max-w-sm gap-3 rounded-lg border bg-card p-4 text-[13px]").attr("role", "status").children(
        h.div.class("flex items-center justify-between").children(
          h.span.class("font-medium").children("Thanks for your review"),
          RatingDisplay(h, { value: model.rating ?? 0, size: "sm" })
        ),
        h.p.class("text-muted-foreground").children(model.review.trim() === "" ? "No written review." : model.review),
        h.div.children(
          Button(h, { variant: "outline", size: "sm", onPress: RatingReviewFormMessage.PressedEditReview() }).children("Edit")
        )
      )
      : h.form
        .class("grid w-full max-w-sm gap-4 rounded-lg border bg-card p-4")
        .on("submit", RatingReviewFormMessage.SubmittedReview())
        .children(
          h.div.class("grid gap-1.5").children(
            h.span.class("text-[13px] font-medium").attr("id", "rating-review-form-legend").children("Overall rating"),
            RadioGroup(h, {
              props: {
                value: model.rating === null ? null : String(model.rating),
                items,
                name: "rating",
                required: true,
                invalid: model.missingRating
              },
              onEmit: { Picked: ({ value }) => RatingReviewFormMessage.PickedRating({ value }) },
              view: (radioGroup) =>
                RatingRoot(h, radioGroup, { size: "lg", class: "-ml-0.5" })
                  .attrs({
                    "aria-labelledby": "rating-review-form-legend",
                    "aria-describedby": model.missingRating ? "rating-review-form-error" : undefined
                  })
                  .children(items.map(({ value }) => RatingStar(h, radioGroup, { value, rating: model.rating })))
            }),
            model.missingRating &&
              h.p.class("text-xs text-destructive").attr("id", "rating-review-form-error").children("Pick a star rating.")
          ),
          h.div.class("grid gap-1.5").children(
            h.label.class("text-[13px] font-medium").attr("for", "rating-review-form-review").children("Review"),
            h.textarea
              .class(inputVariants({ class: "h-auto min-h-20 resize-y py-2" }))
              .attrs({ id: "rating-review-form-review", name: "review", placeholder: "What did you like or dislike?" })
              .value(model.review)
              .on("input", ({ value }) => RatingReviewFormMessage.UpdatedReview({ value }))
          ),
          h.div.children(Button(h, { props: { type: "submit" } }).children("Post review"))
        )
})
