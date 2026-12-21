"use client";

import { useState } from "react";
import Link from "next/link";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import {
  PICKUP_SLOTS,
  ROUTES,
  validate,
  type TouchedFields,
  type TransportFormValues,
} from "./validate";

export default function TransportPage() {
  // Form field states
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [route, setRoute] = useState("");
  const [pickupSlot, setPickupSlot] = useState("");
  const [months, setMonths] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);

  // Track which fields the student has left (onBlur)
  const [touched, setTouched] = useState<TouchedFields>({});

  // Track whether the form was successfully submitted
  const [submitted, setSubmitted] = useState(false);

  const values: TransportFormValues = {
    fullName,
    studentId,
    email,
    mobile,
    route,
    pickupSlot,
    months,
    password,
    confirmPassword,
    terms,
  };

  // Run validation whenever values change so touched fields update live
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const isFormValid = errorCount === 0;

  function markTouched(field: keyof TouchedFields) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();

    // Mark all fields as touched
    setTouched({
      fullName: true,
      studentId: true,
      email: true,
      mobile: true,
      route: true,
      pickupSlot: true,
      months: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  }

  function handleReset() {
    setFullName("");
    setStudentId("");
    setEmail("");
    setMobile("");
    setRoute("");
    setPickupSlot("");
    setMonths("");
    setPassword("");
    setConfirmPassword("");
    setTerms(false);
    setTouched({});
    setSubmitted(false);
  }

  let routeBorderClass = "border-gray-300 focus:border-blue-500";
  if (touched.route && errors.route) {
    routeBorderClass = "border-red-500 focus:border-red-500";
  } else if (touched.route && !errors.route) {
    routeBorderClass = "border-green-500 focus:border-green-500";
  }

  let buttonClass =
    "w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ";
  if (isFormValid) {
    buttonClass =
      buttonClass + "cursor-pointer bg-blue-600 text-white hover:bg-blue-700";
  } else {
    buttonClass = buttonClass + "cursor-not-allowed bg-gray-300 text-gray-500";
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              AIUB Transport Pass
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Apply for your monthly campus bus pass (2500 Tk per month).
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Back Home
          </Link>
        </div>

        {submitted ? (
          <PassCard
            fullName={fullName.trim()}
            studentId={studentId.trim()}
            route={route}
            pickupSlot={pickupSlot}
            months={Number(months)}
            onReset={handleReset}
          />
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-md"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                id="fullName"
                label="Full Name"
                type="text"
                value={fullName}
                placeholder="Nizam Uddin Shuvo"
                error={errors.fullName}
                touched={touched.fullName}
                onChange={setFullName}
                onBlur={() => markTouched("fullName")}
              />

              <FormField
                id="studentId"
                label="Student ID"
                type="text"
                value={studentId}
                placeholder="23-51568-2"
                error={errors.studentId}
                touched={touched.studentId}
                onChange={setStudentId}
                onBlur={() => markTouched("studentId")}
              />

              <FormField
                id="email"
                label="AIUB Email"
                type="email"
                value={email}
                placeholder="shuvo@student.aiub.edu"
                error={errors.email}
                touched={touched.email}
                onChange={setEmail}
                onBlur={() => markTouched("email")}
              />

              <FormField
                id="mobile"
                label="Mobile"
                type="tel"
                value={mobile}
                placeholder="01712345678"
                error={errors.mobile}
                touched={touched.mobile}
                onChange={setMobile}
                onBlur={() => markTouched("mobile")}
              />

              <div>
                <label
                  htmlFor="route"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Route
                </label>
                <select
                  id="route"
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  onBlur={() => markTouched("route")}
                  className={
                    "w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none " +
                    routeBorderClass
                  }
                >
                  <option value="">-- Choose a route --</option>
                  {ROUTES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {touched.route && errors.route && (
                  <p className="mt-1 text-xs text-red-600">{errors.route}</p>
                )}
              </div>

              <FormField
                id="months"
                label="Months (1 to 6)"
                type="number"
                value={months}
                placeholder="3"
                min={1}
                max={6}
                step={1}
                error={errors.months}
                touched={touched.months}
                onChange={setMonths}
                onBlur={() => markTouched("months")}
              />

              <div className="sm:col-span-2">
                <p className="mb-2 text-sm font-medium text-gray-700">
                  Pickup Slot
                </p>
                <div className="flex flex-wrap gap-3">
                  {PICKUP_SLOTS.map((slot) => (
                    <label
                      key={slot}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="pickupSlot"
                        value={slot}
                        checked={pickupSlot === slot}
                        onChange={(e) => setPickupSlot(e.target.value)}
                        onBlur={() => markTouched("pickupSlot")}
                        className="h-4 w-4 text-blue-600"
                      />
                      {slot}
                    </label>
                  ))}
                </div>
                {touched.pickupSlot && errors.pickupSlot && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.pickupSlot}
                  </p>
                )}
              </div>

              <div>
                <FormField
                  id="password"
                  label="Password"
                  type="password"
                  value={password}
                  placeholder="At least 8 chars, 1 uppercase, 1 digit"
                  error={errors.password}
                  touched={touched.password}
                  onChange={setPassword}
                  onBlur={() => markTouched("password")}
                />
                <StrengthMeter password={password} />
              </div>

              <FormField
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                placeholder="Re-enter your password"
                error={errors.confirmPassword}
                touched={touched.confirmPassword}
                onChange={setConfirmPassword}
                onBlur={() => markTouched("confirmPassword")}
              />

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                    onBlur={() => markTouched("terms")}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600"
                  />
                  I accept the AIUB transport rules
                </label>
                {touched.terms && errors.terms && (
                  <p className="mt-1 text-xs text-red-600">{errors.terms}</p>
                )}
              </div>
            </div>

            <div className="mt-6">
              {errorCount > 0 && (
                <p className="mb-2 text-center text-sm font-medium text-amber-700">
                  {errorCount === 1
                    ? "1 field needs attention"
                    : errorCount + " fields need attention"}
                </p>
              )}

              <button
                type="submit"
                disabled={!isFormValid}
                className={buttonClass}
              >
                Apply
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
