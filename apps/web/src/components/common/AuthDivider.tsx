interface AuthDividerProps {
  text?: string;
}

export default function AuthDivider({
  text = "OR",
}: AuthDividerProps) {
  return (
    <div className="auth-divider">
      <span />
      <p className="text-small text-muted">{text}</p>
      <span />
    </div>
  );
}
