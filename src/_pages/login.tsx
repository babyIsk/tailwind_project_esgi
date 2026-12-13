import { useState, type FormEvent } from "react";
import AuthLayout from "../_components/authLayout";
import Button from "../_components/button";
import {
  CheckboxField,
  ErrorSummary,
  FormMessage,
  FormSeparator,
  PasswordField,
  TextField,
  TextLink,
} from "../_components/formField";
import { useForm, type FormErrors } from "../_utils/useForm";
import { validateEmail } from "../_utils/validators";

type LoginValues = { email: string; password: string; remember: boolean };

function validate(values: LoginValues) {
  const errors: FormErrors<LoginValues> = {};
  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;
  if (values.password === "") errors.password = "Saisissez votre mot de passe";
  return errors;
}

export default function Login() {
  const form = useForm<LoginValues>(
    { email: "", password: "", remember: false },
    validate,
  );
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setSuccess(false);
    form.handleSubmit(event, (values) => {
      setSuccess(true);
      form.setValues({ ...values, password: "" });
    });
  }

  return (
    <AuthLayout
      title="Bon retour parmi nous"
      intro="Connectez-vous pour suivre vos commandes et retrouver vos envies"
    >
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <ErrorSummary count={form.errorCount} />
        {success && (
          <FormMessage tone="success">
            Connexion réussie ! Bienvenue dans votre espace Sillage
          </FormMessage>
        )}

        <TextField
          id="login-email"
          type="email"
          label="Adresse e-mail"
          placeholder="nom@exemple.fr"
          autoComplete="email"
          required
          {...form.field("email")}
        />
        <PasswordField
          id="login-password"
          label="Mot de passe"
          placeholder="Votre mot de passe"
          autoComplete="current-password"
          required
          {...form.field("password")}
        />

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
          <CheckboxField
            id="login-remember"
            name="remember"
            checked={form.values.remember}
            onChange={form.handleChange}
          >
            Se souvenir de moi
          </CheckboxField>
          <TextLink href="#">Mot de passe oublié ?</TextLink>
        </div>

        <Button type="submit" size="lg" className="w-full">
          Se connecter
        </Button>
        <FormSeparator>Nouveau sur Sillage ?</FormSeparator>
        <Button
          to="/inscription"
          variant="secondary"
          size="lg"
          className="w-full"
        >
          Créer un compte
        </Button>
      </form>
    </AuthLayout>
  );
}
