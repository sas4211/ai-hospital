import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="auth-container">
      <SignIn appearance={{
        elements: {
          formButtonPrimary: 'btn-radiant',
          card: 'glass-card'
        }
      }} />
    </div>
  );
}
