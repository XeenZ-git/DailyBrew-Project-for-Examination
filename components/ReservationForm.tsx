"use client";

import { useState, type FormEvent } from "react";

interface FormValues {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const initial: FormValues = { name: "", phone: "", date: "", time: "", guests: "2" };

function validate(v: FormValues): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^\+?[0-9\s()-]{10,16}$/.test(v.phone.trim())) errors.phone = "Enter a valid phone number, for example +7 700 123 45 67.";
  if (!v.date) errors.date = "Choose a date.";
  if (!v.time) errors.time = "Choose a time.";
  const guests = Number(v.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) errors.guests = "Guests: from 1 to 10.";
  return errors;
}

export default function ReservationForm() {
  const [values, setValues] = useState<FormValues>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<FormValues | null>(null);

  function update(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(values);
      setValues(initial);
    } else {
      setSent(null);
    }
  }

  const field =
    "w-full rounded-xl border bg-white px-3 py-2 text-espresso focus-visible:outline-2 focus-visible:outline-terracotta";
  const ok = "border-espresso/30";
  const bad = "border-red-700";

  return (
    <section id="reservation" aria-labelledby="reservation-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 id="reservation-title" className="font-display text-3xl font-bold text-espresso md:text-4xl">
            Reserve a table
          </h2>
          <p className="mt-3 max-w-prose text-roast">
            Planning a study session or a meeting? Leave your details and we will keep a table for you. This
            form works without a backend, so the data stays in your browser and is not sent anywhere.
          </p>
          {sent && (
            <div role="status" className="mt-5 rounded-2xl bg-sage/20 p-5">
              <p className="font-display text-xl font-bold text-espresso">Table reserved (demo)</p>
              <p className="mt-1 text-roast">
                Thank you, {sent.name}! We are waiting for {sent.guests} {Number(sent.guests) === 1 ? "guest" : "guests"} on{" "}
                {sent.date} at {sent.time}.
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid gap-4 rounded-3xl bg-white p-5 shadow-md sm:grid-cols-2 md:p-6">
          <div className="sm:col-span-2">
            <label htmlFor="res-name" className="mb-1 block text-sm font-semibold text-espresso">
              Your name
            </label>
            <input
              id="res-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "res-name-error" : undefined}
              className={`${field} ${errors.name ? bad : ok}`}
            />
            {errors.name && (
              <p id="res-name-error" className="mt-1 text-sm text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="res-phone" className="mb-1 block text-sm font-semibold text-espresso">
              Phone number
            </label>
            <input
              id="res-phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "res-phone-error" : undefined}
              className={`${field} ${errors.phone ? bad : ok}`}
            />
            {errors.phone && (
              <p id="res-phone-error" className="mt-1 text-sm text-red-700">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="res-date" className="mb-1 block text-sm font-semibold text-espresso">
              Date
            </label>
            <input
              id="res-date"
              type="date"
              value={values.date}
              onChange={(e) => update("date", e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "res-date-error" : undefined}
              className={`${field} ${errors.date ? bad : ok}`}
            />
            {errors.date && (
              <p id="res-date-error" className="mt-1 text-sm text-red-700">
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="res-time" className="mb-1 block text-sm font-semibold text-espresso">
              Time
            </label>
            <input
              id="res-time"
              type="time"
              value={values.time}
              onChange={(e) => update("time", e.target.value)}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? "res-time-error" : undefined}
              className={`${field} ${errors.time ? bad : ok}`}
            />
            {errors.time && (
              <p id="res-time-error" className="mt-1 text-sm text-red-700">
                {errors.time}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="res-guests" className="mb-1 block text-sm font-semibold text-espresso">
              Number of guests
            </label>
            <input
              id="res-guests"
              type="number"
              min={1}
              max={10}
              value={values.guests}
              onChange={(e) => update("guests", e.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? "res-guests-error" : undefined}
              className={`${field} ${errors.guests ? bad : ok}`}
            />
            {errors.guests && (
              <p id="res-guests-error" className="mt-1 text-sm text-red-700">
                {errors.guests}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white transition hover:bg-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso sm:col-span-2"
          >
            Reserve a table
          </button>
        </form>
      </div>
    </section>
  );
}
