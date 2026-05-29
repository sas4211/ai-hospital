import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="auth-container">
      <SignUp appearance={{
        elements: {
          formButtonPrimary: 'btn-radiant',
          card: 'glass-card'
        }
      }} />
    </div>
  );
}
