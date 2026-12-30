"use client";

import { useState, type InputHTMLAttributes } from "react";

const rules = {
  phone: { pattern: "[0-9]{10}", message: "Enter a phone number with exactly 10 digits, without spaces or symbols." },
  budget: { pattern: "[1-9][0-9]{0,11}", message: "Enter a positive whole-number budget in INR (up to 12 digits)." },
};

export function isValidPhone(value: string) {
  return /^[0-9]{10}$/.test(value);
}

export function isValidBudget(value: string) {
  return /^[1-9][0-9]{0,11}$/.test(value);
}

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type" | "value" | "defaultValue" | "onChange" | "onInvalid" | "pattern" | "inputMode"> & {
  name: keyof typeof rules;
};

export default function NumericLeadInput({ name, ...props }: Props) {
  const [value, setValue] = useState("");
  const rule = rules[name];

  return <input {...props}
    name={name}
    type={name === "phone" ? "tel" : "text"}
    inputMode="numeric"
    required
    pattern={rule.pattern}
    title={rule.message}
    value={value}
    onChange={(event) => {
      const input = event.currentTarget;
      input.setCustomValidity("");
      // Reject letters, signs, whitespace, decimals and mixed-content paste.
      // Keep numbers as strings so phone numbers retain leading zeroes.
      if (/^[0-9]*$/.test(input.value) && (name !== "phone" || input.value.length <= 10)) setValue(input.value);
    }}
    onInvalid={(event) => event.currentTarget.setCustomValidity(rule.message)}
  />;
}
