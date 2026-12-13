import { useState } from "react";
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
import { CheckIcon } from "../_components/icons";
import { useForm, type FormErrors } from "../_utils/useForm";
import {
  passwordRules,
  validateEmail,
  validateNewPassword,
} from "../_utils/validators";

type RegisterValues = {
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  password: string;
  confirm: string;
  terms: boolean;
  newsletter: boolean;
};

const initialValues: RegisterValues = {
  firstName: "",
  lastName: "",
  email: "",
  birthDate: "",
  password: "",
  confirm: "",
  terms: false,
  newsletter: false,
};

function today() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

function validate(values: RegisterValues) {
  const errors: FormErrors<RegisterValues> = {};

  if (values.firstName.trim() === "")
    errors.firstName = "Saisissez votre prénom";
  if (values.lastName.trim() === "") errors.lastName = "Saisissez votre nom";

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.birthDate > today())
    errors.birthDate = "La date de naissance ne peut pas être dans le futur";

  const passwordError = validateNewPassword(values.password);
  if (passwordError) errors.password = passwordError;

  if (values.confirm === "") errors.confirm = "Confirmez votre mot de passe";
  else if (values.confirm !== values.password)
    errors.confirm = "Les deux mots de passe ne correspondent pas";

  if (!values.terms)
    errors.terms = "Acceptez les conditions générales pour créer votre compte";

  return errors;
}

function PasswordRules({ password }: { password: string }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {passwordRules.map((rule) => {
        const ok = rule.test(password);
        return (
          <li
            key={rule.label}
            className={`flex items-center gap-1.5 transition-colors ${ok ? "font-medium text-emerald-800 dark:text-emerald-400" : ""}`}
          >
            {ok ? (
              <CheckIcon />
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex size-4 items-center justify-center"
              >
                <span className="size-1.5 rounded-full bg-current" />
              </span>
            )}
            {rule.label}
            <span className="sr-only">
              {ok ? " : respecté" : " : à respecter"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Register() {
  const form = useForm<RegisterValues>(initialValues, validate);
  const [created, setCreated] = useState<RegisterValues | null>(null);

  if (created) {
    return (
      <AuthLayout
        title={`Bienvenue, ${created.firstName.trim()} !`}
        intro="Vous faites maintenant partie du Cercle Sillage."
      >
        <div
          ref={(element) => element?.focus({ preventScroll: true })}
          tabIndex={-1}
          className="flex flex-col gap-6 focus:outline-none"
        >
          <FormMessage tone="success">
            Votre compte est créé ! Un e-mail de confirmation a été envoyé à{" "}
            {created.email.trim()}.
          </FormMessage>
          <p className="text-stone-700 dark:text-stone-300">
            Votre code de bienvenue −10 % est valable sur votre première
            commande
            {created.newsletter
              ? ", et vous recevrez la lettre Sillage deux fois par mois"
              : "."}
          </p>
          <Button to="/" size="lg" className="w-full">
            Découvrir les parfums
          </Button>
          <Button
            to="/connexion"
            variant="secondary"
            size="lg"
            className="w-full"
          >
            Se connecter
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Créer votre compte"
      intro="Rejoignez le Cercle Sillage : échantillons offerts, liste d’envies et suivi de commande"
    >
      <form
        noValidate
        onSubmit={(event) =>
          form.handleSubmit(event, (values) => {
            setCreated(values);
            window.scrollTo({ top: 0 });
          })
        }
        className="flex flex-col gap-6"
      >
        <ErrorSummary count={form.errorCount} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-4">
          <TextField
            id="register-firstName"
            label="Prénom"
            autoComplete="given-name"
            required
            {...form.field("firstName")}
          />
          <TextField
            id="register-lastName"
            label="Nom"
            autoComplete="family-name"
            required
            {...form.field("lastName")}
          />
        </div>

        <TextField
          id="register-email"
          type="email"
          label="Adresse e-mail"
          placeholder="nom@exemple.fr"
          autoComplete="email"
          required
          {...form.field("email")}
        />
        <TextField
          id="register-birthDate"
          type="date"
          label="Date de naissance"
          autoComplete="bday"
          max={today()}
          hint="Pour recevoir une attention le jour de votre anniversaire"
          {...form.field("birthDate")}
        />
        <PasswordField
          id="register-password"
          label="Mot de passe"
          autoComplete="new-password"
          required
          hint={<PasswordRules password={form.values.password} />}
          {...form.field("password")}
        />
        <PasswordField
          id="register-confirm"
          label="Confirmer le mot de passe"
          autoComplete="new-password"
          required
          {...form.field("confirm")}
        />

        <div className="flex flex-col">
          <CheckboxField
            id="register-terms"
            name="terms"
            required
            checked={form.values.terms}
            onChange={form.handleChange}
            error={form.errors.terms}
          >
            J’accepte les{" "}
            <TextLink href="#">conditions générales de vente</TextLink>
            <span
              className="ml-0.5 text-red-800 dark:text-red-300"
              aria-hidden="true"
            >
              *
            </span>
          </CheckboxField>
          <CheckboxField
            id="register-newsletter"
            name="newsletter"
            checked={form.values.newsletter}
            onChange={form.handleChange}
          >
            Je souhaite recevoir la lettre Sillage (2 envois par mois)
          </CheckboxField>
        </div>

        <Button type="submit" size="lg" className="w-full">
          Créer mon compte
        </Button>
        <FormSeparator>Déjà membre ?</FormSeparator>
        <Button
          to="/connexion"
          variant="secondary"
          size="lg"
          className="w-full"
        >
          Se connecter
        </Button>
      </form>
    </AuthLayout>
  );
}
