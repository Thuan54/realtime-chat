import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "./AuthInput";
import { registerSchema } from "../schemas/auth.schema";
import { useAuth } from "../hooks/useAuth";

import type { RegisterFormValues } from "../types/auth.types";

export default function RegisterForm() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      dateOfBirth: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setServerError("");

      await registerUser({
        email: data.email,
        username: data.username,
        password: data.password,
      });

      navigate("/channels/@me", { replace: true });
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to create account. Please try again."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
      <AuthInput
        label="Email"
        name="email"
        type="email"
        placeholder="Enter your email"
        register={register}
        error={errors.email?.message}
        required
      />

      <AuthInput
        label="Username"
        name="username"
        placeholder="Choose a username"
        register={register}
        error={errors.username?.message}
        required
      />

      <AuthInput
        label="Password"
        name="password"
        type="password"
        placeholder="Create a password"
        register={register}
        error={errors.password?.message}
        required
      />

      <AuthInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="Confirm your password"
        register={register}
        error={errors.confirmPassword?.message}
        required
      />

      <AuthInput
        label="Date of Birth"
        name="dateOfBirth"
        type="date"
        register={register}
        error={errors.dateOfBirth?.message}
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
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>

      <p className="text-small text-muted auth-switch">
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Log In
        </Link>
      </p>
    </form>
  );
}
