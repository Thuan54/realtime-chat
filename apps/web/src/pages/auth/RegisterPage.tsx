import AuthLayout from "../../components/common/AuthLayout";
import AuthBrand from "../../components/common/AuthBrand";
import RegisterForm from "../../features/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout>
      <div className="card card-elevated auth-card auth-card-wide">
        <AuthBrand />

        <div className="auth-heading">
          <h1 className="text-heading">Create an account</h1>
          <p className="text-body text-muted">
            Join the community and start connecting!
          </p>
        </div>

        <RegisterForm />
      </div>
    </AuthLayout>
  );
}
