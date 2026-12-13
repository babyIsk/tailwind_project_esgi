const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value: string): string {
  if (value.trim() === "") return "Saisissez votre adresse e-mail.";
  if (!EMAIL_PATTERN.test(value.trim()))
    return "Adresse e-mail invalide. Exemple : nom@exemple.fr";
  return "";
}

export const passwordRules = [
  { label: "8 caractères minimum", test: (value: string) => value.length >= 8 },
  { label: "Une majuscule", test: (value: string) => /\p{Lu}/u.test(value) },
  { label: "Un chiffre", test: (value: string) => /\d/.test(value) },
];

export function validateNewPassword(value: string): string {
  if (value === "") return "Choisissez un mot de passe.";
  if (!passwordRules.every((rule) => rule.test(value)))
    return "Le mot de passe ne respecte pas encore toutes les règles.";
  return "";
}
