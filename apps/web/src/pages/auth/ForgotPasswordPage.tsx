import AuthLayout from "../../components/common/AuthLayout";
import AuthBrand from "../../components/common/AuthBrand";
import ForgotPasswordForm from "../../features/auth/components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <div className="card card-elevated auth-card">
        <AuthBrand />

        <div className="auth-heading">
          <h1 className="text-heading">Forgot your password?</h1>
          <p className="text-body text-muted">
            Enter your email and we'll help you get back into your account.
          </p>
        </div>

        <ForgotPasswordForm />
      </div>
    </AuthLayout>
  );
}
