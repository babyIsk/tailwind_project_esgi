import { useState, type FormEvent } from "react";
import Button from "./button";
import { AlertIcon, CheckIcon } from "./icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Formulaire d'inscription à la lettre : validation à l'envoi, message d'erreur ou de succès. */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(false);

    if (email.trim() === "") return setError("Saisissez votre adresse e-mail.");
    if (!EMAIL_PATTERN.test(email.trim()))
      return setError("Adresse e-mail invalide. Exemple : nom@exemple.fr");
    if (!consent)
      return setError("Cochez la case pour recevoir la lettre Sillage.");

    setError("");
    setSuccess(true);
    setEmail("");
  }

  const invalid = error !== "";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full max-w-130 flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="nl-email" className="text-sm font-medium">
          Adresse e-mail
          <span className="ml-0.5 text-red-800" aria-hidden="true">
            *
          </span>
        </label>
        <div className="flex gap-3">
          <input
            id="nl-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="nom@exemple.fr"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={invalid}
            aria-describedby="nl-msg"
            className={`min-h-12 flex-1 rounded-lg border bg-white px-4 py-3 transition placeholder:text-stone-600 hover:border-stone-700 focus:border-brand-700 focus:outline-2 focus:outline-offset-2 focus:outline-brand-500 ${invalid ? "border-red-800 bg-red-50 focus:outline-red-800" : "border-stone-500"}`}
          />
          <Button type="submit" className="min-h-12">
            S’inscrire
          </Button>
        </div>
      </div>

      <label className="flex min-h-11 cursor-pointer items-start gap-2.5 text-sm text-stone-700">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 size-4.5 cursor-pointer accent-brand-700"
        />
        <span>
          J’accepte de recevoir la lettre Sillage (2 envois par mois,
          désinscription en un clic).
        </span>
      </label>

      <div id="nl-msg" aria-live="polite">
        {invalid && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-red-800">
            <AlertIcon />
            {error}
          </p>
        )}
        {success && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-800">
            <CheckIcon />
            Merci ! Votre code −10 % arrive dans votre boîte mail.
          </p>
        )}
      </div>
    </form>
  );
}
