
interface PasswordStrengthProps {
  password: string;
}

const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  if (!password) return null;

  const checks = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ];

  const strength = checks.filter(Boolean).length;

  const labels = ["Weak", "Fair", "Good", "Strong"];

  const colors = [
    "bg-destructive",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-emerald-500",
  ];

  return (
    <div className="space-y-2" aria-live="polite">
      <div className="flex gap-1.5">
        {checks.map((_, index) => (
          <div
            key={index}
            className={`h-1 flex-1 rounded-full transition-colors ${
              index < strength
                ? colors[strength - 1]
                : "bg-muted"
            }`}
          />
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        Password strength:{" "}
        <span className="font-medium text-foreground">
          {labels[strength - 1]}
        </span>
      </p>
    </div>
  );
};

export default PasswordStrength;
