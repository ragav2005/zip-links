import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import AuthLayout from "~/components/AuthLayout";
import Field, { describeField } from "~/components/Field";
import PasswordInput from "~/components/PasswordInput";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { goToApp } from "~/lib/authRedirect";
import { validateEmail } from "~/lib/utils";
import { useAuth } from "~/stores/useAuth";

const SignIn = () => {
  const { signIn, isLoading } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      email: validateEmail(email) ? undefined : "enter a valid email address",
      password: password ? undefined : "enter your password",
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    if (await signIn(email, password)) goToApp(navigate, state);
  };

  return (
    <AuthLayout
      title="Sign in"
      switchText="New to ZipLinks?"
      switchLabel="Create an account"
      switchTo="/auth/signup"
    >
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        <Field id="email" label="Email" error={errors.email}>
          <Input
            {...describeField("email", errors.email)}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field id="password" label="Password" error={errors.password}>
          <PasswordInput
            {...describeField("password", errors.password)}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
