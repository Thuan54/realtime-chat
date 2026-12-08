import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface AuthInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
  name: string;
  register: any;
  required?: boolean;
}

export default function AuthInput({
  label,
  type = "text",
  placeholder,
  error,
  name,
  register,
  required = false,
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="input-group auth-input-group">
      <label className="input-label" htmlFor={name}>
        {label}
        {required && <span className="auth-required"> *</span>}
      </label>

      <div className="auth-input-wrapper">
        <input
          id={name}
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          className={`input-field ${error ? "input-error" : ""}`}
          {...register(name)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            className="btn btn-ghost btn-icon auth-password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <span id={`${name}-error`} className="auth-error text-small" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
