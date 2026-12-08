import { MessageCircle } from "lucide-react";

export default function AuthBrand() {
  return (
    <div className="auth-brand">
      <div className="auth-brand-icon">
        <MessageCircle size={28} />
      </div>

      <span className="text-title text-bold">
        Discord
      </span>
    </div>
  );
}
