import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthInput from "./AuthInput";
import { loginSchema } from "../schemas/auth.schema";
import { useAuth } from "../hooks/useAuth";

import type { LoginFormValues } from "../types/auth.types";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setServerError("");

      await login({
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe
      });

      navigate("/channels/@me", { replace: true });
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to log in. Please try again."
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
        label="Password"
        name="password"
        type="password"
        placeholder="Enter your password"
        register={register}
        error={errors.password?.message}
        required
      />

      <div className="auth-form-options">
        <label className="auth-checkbox">
          <input type="checkbox" {...register("rememberMe")} />
          <span>Remember me</span>
        </label>

        <Link to="/forgot-password" className="text-link text-small">
          Forgot password?
        </Link>
      </div>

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
        {isSubmitting ? "Logging in..." : "Log In"}
      </button>

      <p className="text-small text-muted auth-switch">
        Need an account?{" "}
        <Link to="/register" className="text-link">
          Register
        </Link>
      </p>
    </form>
  );
}