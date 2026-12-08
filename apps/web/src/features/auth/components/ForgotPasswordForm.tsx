import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "./AuthInput";
import { forgotPasswordSchema } from "../schemas/auth.schema";
import { authService } from "../services/authService";

import type { ForgotPasswordValues } from "../types/auth.types";

export default function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    try {
      setServerError("");

      await authService.forgotPassword(data);

      setSubmitted(true);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to process your request."
      );
    }
  };

  if (submitted) {
    return (
      <div className="auth-success">
        <h3 className="text-title">Check your email</h3>

        <p className="text-body text-muted">
          If an account exists with that email, you'll receive
          password reset instructions.
        </p>

        <Link to="/login" className="btn btn-primary btn-md">
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
      <AuthInput
        label="Email"
        name="email"
        type="email"
        placeholder="Enter your registered email"
        register={register}
        error={errors.email?.message}
        required
      />

      {serverError && (
        <p className="auth-error text-small" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary btn-lg auth-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Reset Instructions"}
      </button>

      <Link to="/login" className="text-link text-small auth-back-link">
        Back to Login
      </Link>
    </form>
  );
}