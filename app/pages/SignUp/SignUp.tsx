import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import AuthLayout from "~/components/AuthLayout";
import Field, { describeField } from "~/components/Field";
import PasswordInput from "~/components/PasswordInput";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { goToApp } from "~/lib/authRedirect";
import { validateEmail, validatePassword } from "~/lib/utils";
import { useAuth } from "~/stores/useAuth";

interface Errors {
  name?: string;
  email?: string;
  password?: string;
}

const getNameError = (name: string) => {
  const { length } = name.trim();
  if (length < 2) return "enter at least 2 characters";
  if (length > 50) return "use 50 characters or fewer";
};

const SignUp = () => {
  const { signUp, isLoading } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Errors = {
      name: getNameError(name),
      email: validateEmail(email) ? undefined : "enter a valid email address",
      password: validatePassword(password) ?? undefined,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    if (await signUp(name, email, password)) goToApp(navigate, state);
  };

  return (
    <AuthLayout
      title="Create your account"
      switchText="Already have one?"
      switchLabel="Sign in"
      switchTo="/auth/signin"
    >
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        <Field id="fullName" label="Name" error={errors.name}>
          <Input
            {...describeField("fullName", errors.name)}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input
            {...describeField("email", errors.email)}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field
          id="password"
          label="Password"
          error={errors.password}
          hint="At least 8 characters, with upper and lower case letters, a number and a symbol."
        >
          <PasswordInput
            {...describeField("password", errors.password, true)}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
