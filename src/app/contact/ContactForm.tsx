"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Turnstile from "react-turnstile";
import { z } from "zod";

import { Button } from "@/components/ui/Button/Button";
import LinkButton from "@/components/ui/Button/LinkButton";
import { CircleCheckBig } from "lucide-react";

type Props = {
  negativeTopMargin?: boolean;
  title?: string;
  className?: string;
  toEmail?: string;
};

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email(),
  phone: z
    .string()
    .transform((val) => val.replace(/\D/g, "")) // strip non-numeric
    .refine(
      (val) => {
        if (val.length === 10) return true;
        if (val.length === 11 && val.startsWith("1")) return true;
        return false;
      },
      {
        message: "10 digit number please",
      }
    ),
  zip: z
    .string()
    .optional()
    .refine((val) => !val || /^\d{5}(-\d{4})?$/.test(val), {
      message: "Invalid Zip code",
    }),
  message: z.string().min(5, "At least 5 characters"),
  captchaToken: z.string().min(1, "Please complete the CAPTCHA."),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm({
  negativeTopMargin = false,
  title,
  className,
  toEmail,
}: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: {
      errors,
      isSubmitting,
      isSubmitSuccessful,
      touchedFields,
      isSubmitted,
    },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur", // validates on submit by default
    reValidateMode: "onBlur", // revalidates when a field is blurred
  });

  const onSubmit = async (data: FormData) => {
    try {
      const pageUrl = typeof window !== "undefined" ? window.location.href : "";

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, toEmail, pageUrl }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      reset();
    } catch (error) {
      console.error("Send message error:", error);
      alert("There was an error sending your message. Please try again.");
    }
  };

  const showError = (field: keyof FormData) =>
    errors[field] && (touchedFields[field] || isSubmitted);

  // Form submission successful
  if (isSubmitSuccessful) {
    return (
      <div
        className={`bg-white/20 ${
          negativeTopMargin ? "-mt-30" : ""
        } p-5 pt-18 pb-12 shadow-md rounded-md max-w-3xl mx-auto text-center ${className}`}
      >
        <div className="flex justify-center text-green-500 text-5xl mb-5">
          <CircleCheckBig size={72} strokeWidth={2.25} />
        </div>
        <h2 className="text-2xl font-semibold">Thank you for reaching out!</h2>
        <p className="mb-12">We&apos;ll get back to you soon.</p>
        <p className="mb-4">Have you seen our barns?</p>
        <LinkButton
          href="/shop"
          variant="primary"
          theme="light"
          className="inline-flex"
        >
          Shop Styles and Prices Now!
        </LinkButton>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`space-y-4 ${
        negativeTopMargin ? "-mt-27" : ""
      }   shadow-md rounded-md px-4 pb-2 pt-8 mx-auto ${className}`}
      id="contact-form"
      autoComplete="on"
    >
      {/* Title, if provided */}
      {title && (
        <h3 className="text-2xl md:text-4xl mb-8 text-center font-bold">
          {title}
        </h3>
      )}

      {/* First Row: Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          className={`p-2 transition-all ${
            showError("name")
              ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
              : ""
          }`}
        >
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="name" className="font-medium">
              Name
            </label>
            {showError("name") && (
              <span className="text-red-500 text-sm">
                {errors.name?.message}
              </span>
            )}
          </div>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            {...register("name")}
            className="border bg-[#fff] border-gray-300 rounded p-3 w-full focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        <div
          className={`p-2 transition-all ${
            showError("email")
              ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
              : ""
          }`}
        >
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="email" className="font-medium">
              Email
            </label>
            {showError("email") && (
              <span className="text-red-500 text-sm">
                {errors.email?.message}
              </span>
            )}
          </div>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
            className="border bg-[#fff] border-gray-300 rounded p-3 w-full focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Second Row: Phone + Zip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`p-2 transition-all ${
            showError("phone")
              ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
              : ""
          }`}
        >
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="phone" className="font-medium">
              Phone Number
            </label>
            {showError("phone") && (
              <span className="text-red-500 text-sm">
                {errors.phone?.message}
              </span>
            )}
          </div>
          <input
            id="phone"
            type="tel"
            placeholder="269-505-5500"
            autoComplete="tel"
            {...register("phone")}
            className="border bg-[#fff] border-gray-300 rounded p-3 w-full focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        <div
          className={`p-2 transition-all ${
            showError("zip")
              ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
              : ""
          }`}
        >
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="zip" className="font-medium">
              Zip Code (Optional)
            </label>
            {showError("zip") && (
              <span className="text-red-500 text-sm">
                {errors.zip?.message}
              </span>
            )}
          </div>
          <input
            id="zip"
            type="text"
            autoComplete="postal-code"
            {...register("zip")}
            placeholder="49555"
            className="border bg-[#fff] border-gray-300 rounded p-3 w-full focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Message */}
      <div
        className={`p-2 transition-all ${
          showError("message")
            ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
            : ""
        }`}
      >
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="message" className="font-medium">
            Message
          </label>
          {showError("message") && (
            <span className="text-red-500 text-sm">
              {errors.message?.message}
            </span>
          )}
        </div>
        <textarea
          id="message"
          placeholder="Your message here..."
          autoComplete="off"
          {...register("message")}
          rows={5}
          className="border bg-[#fff] border-gray-300 rounded p-3 w-full focus:ring-2 focus:ring-primary focus:outline-none"
        />
      </div>

      <div className="mb-6 flex justify-center">
        <div className="pt-2 flex flex-col items-center md:flex-row md:justify-between md:items-center gap-8">
          <div
            className={`relative p-2 ${
              errors.captchaToken
                ? "shadow-[2px_2px_0px_#f8717178] rounded-md bg-red-50"
                : ""
            }`}
          >
            {errors.captchaToken && (
              <div className="absolute -bottom-2  text-red-500 text-sm p-1">
                {errors.captchaToken.message}
              </div>
            )}
            <input
              type="hidden"
              {...register("captchaToken", {
                validate: (value) => value || "Please complete the CAPTCHA.",
              })}
            />
            <div className="scale-90 sm:scale-100">
              <Turnstile
                sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onVerify={(token) =>
                  setValue("captchaToken", token, { shouldValidate: true })
                }
                onExpire={() =>
                  setValue("captchaToken", "", { shouldValidate: true })
                }
                theme="light"
              />
            </div>
          </div>
          <Button
            variant="primary"
            theme="light"
            type="submit"
            disabled={isSubmitting || isSubmitSuccessful}
          >
            {isSubmitting
              ? "Sending..."
              : isSubmitSuccessful
              ? "Sent!"
              : "Send Message"}
          </Button>
        </div>
      </div>
    </form>
  );
}
