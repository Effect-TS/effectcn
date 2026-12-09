import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Input } from "#ui/input"
import {
  Stepper,
  StepperHeader,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperText,
  StepperTitle,
  stepperStatus
} from "#ui/stepper"

const steps = ["Contact", "Shipping", "Payment", "Review"]

const StepperCheckoutMessage = UiSchema.TaggedEnum({
  UpdatedEmail: { value: Schema.String },
  UpdatedAddress: { value: Schema.String },
  UpdatedCard: { value: Schema.String },
  SubmittedStep: {},
  PressedBack: {},
  PressedStartOver: {}
})

const Model = Schema.Struct({
  step: Schema.Number,
  email: Schema.String,
  address: Schema.String,
  card: Schema.String,
  error: Schema.NullOr(Schema.String),
  placed: Schema.Boolean
})

const problemWith = (model: typeof Model.Type): string | null => {
  switch (model.step) {
    case 0:
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(model.email) ? null : "Enter an email address like name@example.com."
    case 1:
      return model.address.trim().length >= 6 ? null : "Enter the street and number."
    case 2:
      return /^\d{16}$/.test(model.card.replace(/\s/g, "")) ? null : "A card number has 16 digits."
    default:
      return null
  }
}

const field = (
  h: Html.H<typeof StepperCheckoutMessage.Type>,
  options: {
    readonly id: string
    readonly label: string
    readonly value: string
    readonly error: string | null
    readonly placeholder: string
    readonly onUpdate: (event: { readonly value: string }) => typeof StepperCheckoutMessage.Type
  }
) =>
  h.div.class("grid gap-1.5").children(
    h.label.class("text-[13px] font-medium").attr("for", options.id).children(options.label),
    Input(h, { props: { value: options.value }, onUpdate: options.onUpdate }).attrs({
      id: options.id,
      placeholder: options.placeholder,
      "aria-invalid": options.error === null ? undefined : "true",
      "aria-describedby": options.error === null ? undefined : `${options.id}-error`
    }),
    options.error !== null &&
      h.p.class("text-xs text-destructive").attr("id", `${options.id}-error`).children(options.error)
  )

export const StepperCheckout = Html.component({
  name: "StepperCheckout",
  model: Model,
  message: StepperCheckoutMessage
}).make({
  init: () => ({ step: 0, email: "", address: "", card: "", error: null, placed: false }),
  update: {
    UpdatedEmail: ($, { value }) => $.evolve({ email: value, error: null }),
    UpdatedAddress: ($, { value }) => $.evolve({ address: value, error: null }),
    UpdatedCard: ($, { value }) => $.evolve({ card: value, error: null }),
    SubmittedStep: ($) => {
      const error = problemWith($.model)
      if (error !== null) return $.evolve({ error })
      return $.model.step === steps.length - 1
        ? $.evolve({ placed: true })
        : $.evolve({ step: $.model.step + 1, error: null })
    },
    PressedBack: ($) => $.evolve({ step: Math.max(0, $.model.step - 1), error: null }),
    PressedStartOver: ($) => $.evolve({ step: 0, email: "", address: "", card: "", error: null, placed: false })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-6").children(
      Stepper(h).attr("aria-label", "Checkout").children(
        steps.map((title, index) =>
          StepperItem(h, {
            status: model.placed
              ? "complete"
              : index === model.step && model.error !== null
              ? "error"
              : stepperStatus(index, model.step)
          }).children(
            StepperHeader(h).attr("aria-current", index === model.step ? "step" : undefined).children(
              StepperIndicator(h, { step: index + 1 }),
              StepperText(h, { class: "max-sm:sr-only" }).children(StepperTitle(h).children(title))
            ),
            StepperSeparator(h)
          )
        )
      ),
      model.placed
        ? h.div.class("grid gap-3 rounded-lg border bg-card p-4 text-[13px]").attr("role", "status").children(
          h.p.class("font-medium").children("Order placed"),
          h.p.class("text-muted-foreground").children(`A receipt is on its way to ${model.email}.`),
          h.div.children(
            Button(h, { variant: "outline", size: "sm", onPress: StepperCheckoutMessage.PressedStartOver() }).children(
              "Start over"
            )
          )
        )
        : h.form
          .class("grid gap-4 rounded-lg border bg-card p-4")
          .attr("novalidate", "")
          .on("submit", StepperCheckoutMessage.SubmittedStep())
          .children(
            model.step === 0 &&
              field(h, {
                id: "stepper-checkout-email",
                label: "Email",
                value: model.email,
                error: model.error,
                placeholder: "ada@example.com",
                onUpdate: ({ value }) => StepperCheckoutMessage.UpdatedEmail({ value })
              }),
            model.step === 1 &&
              field(h, {
                id: "stepper-checkout-address",
                label: "Street address",
                value: model.address,
                error: model.error,
                placeholder: "12 Harbour Lane",
                onUpdate: ({ value }) => StepperCheckoutMessage.UpdatedAddress({ value })
              }),
            model.step === 2 &&
              field(h, {
                id: "stepper-checkout-card",
                label: "Card number",
                value: model.card,
                error: model.error,
                placeholder: "4242 4242 4242 4242",
                onUpdate: ({ value }) => StepperCheckoutMessage.UpdatedCard({ value })
              }),
            model.step === 3 &&
              h.dl.class("grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]").children(
                h.dt.class("text-muted-foreground").children("Email"),
                h.dd.children(model.email),
                h.dt.class("text-muted-foreground").children("Ship to"),
                h.dd.children(model.address),
                h.dt.class("text-muted-foreground").children("Card"),
                h.dd.class("tabular-nums").children(`ending ${model.card.replace(/\s/g, "").slice(-4)}`)
              ),
            h.div.class("flex justify-between").children(
              Button(h, {
                variant: "ghost",
                props: { disabled: model.step === 0 },
                onPress: StepperCheckoutMessage.PressedBack()
              }).children("Back"),
              Button(h, { props: { type: "submit" } }).children(model.step === steps.length - 1 ? "Place order" : "Next")
            )
          )
    )
})
