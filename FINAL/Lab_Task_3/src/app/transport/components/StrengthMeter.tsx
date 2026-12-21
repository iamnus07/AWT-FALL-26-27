import { getPasswordStrength, type PasswordStrength } from "../validate";

type StrengthMeterProps = {
  password: string;
};

const barWidthClasses: Record<PasswordStrength, string> = {
  none: "w-0",
  weak: "w-1/3",
  medium: "w-2/3",
  strong: "w-full",
};

const barColorClasses: Record<PasswordStrength, string> = {
  none: "bg-gray-200",
  weak: "bg-red-500",
  medium: "bg-yellow-500",
  strong: "bg-green-500",
};

const labelText: Record<PasswordStrength, string> = {
  none: "Enter a password",
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
};

const labelColorClasses: Record<PasswordStrength, string> = {
  none: "text-gray-500",
  weak: "text-red-600",
  medium: "text-yellow-600",
  strong: "text-green-600",
};

export default function StrengthMeter({ password }: StrengthMeterProps) {
  const strength = getPasswordStrength(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={
            "h-2 rounded-full transition-all " +
            barWidthClasses[strength] +
            " " +
            barColorClasses[strength]
          }
        />
      </div>
      <p className={"mt-1 text-xs font-medium " + labelColorClasses[strength]}>
        Strength: {labelText[strength]}
      </p>
    </div>
  );
}
