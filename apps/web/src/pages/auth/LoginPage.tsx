import AuthLayout from "../../components/common/AuthLayout";
import AuthBrand from "../../components/common/AuthBrand";
import LoginForm from "../../features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="card card-elevated auth-card">
        <AuthBrand />

        <div className="auth-heading">
          <h1 className="text-heading">Welcome back!</h1>
          <p className="text-body text-muted">
            We're so excited to see you again!
          </p>
        </div>

        <LoginForm />
      </div>
    </AuthLayout>
  );
}
