import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertIcon, CheckIcon, EyeIcon, EyeOffIcon } from "./icons";

const inputBase =
  "min-h-13 w-full scroll-mt-44 rounded-lg border px-4 py-3 text-stone-900 transition placeholder:text-stone-600 focus:outline-2 focus:outline-offset-2 dark:text-stone-100 dark:scheme-dark dark:placeholder:text-stone-400";
const inputValid =
  "border-stone-500 bg-white hover:border-stone-700 focus:border-brand-700 focus:outline-brand-500 dark:bg-stone-900 dark:hover:border-stone-300 dark:focus:border-brand-300 dark:focus:outline-brand-300";
const inputInvalid =
  "border-red-800 bg-red-50 focus:outline-red-800 dark:border-red-300 dark:bg-red-950/40 dark:focus:outline-red-300";

const messageTones = {
  error:
    "border-red-800 bg-red-50 text-red-800 dark:border-red-300 dark:bg-red-950/40 dark:text-red-300",
  success:
    "border-emerald-800 bg-emerald-50 text-emerald-800 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-emerald-400",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="flex items-start gap-1.5 text-sm font-medium text-red-800 dark:text-red-300"
    >
      <span className="mt-0.5 shrink-0">
        <AlertIcon />
      </span>{" "}
      {message}
    </p>
  );
}

type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "className"
> & {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  trailing?: ReactNode;
};

export function TextField({
  id,
  label,
  error,
  hint,
  trailing,
  required,
  ...inputProps
}: TextFieldProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy =
    [hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {" "}
        {label}{" "}
        {required ? (
          <span
            className="ml-0.5 text-red-800 dark:text-red-300"
            aria-hidden="true"
          >
            *
          </span>
        ) : (
          <span className="ml-1.5 font-normal text-stone-600 dark:text-stone-400">
            (facultatif)
          </span>
        )}
      </label>
      <div className="relative">
        <input
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${inputBase} ${error ? inputInvalid : inputValid} ${trailing ? "pr-13" : ""}`}
          {...inputProps}
        />
        {trailing}
      </div>{" "}
      {hint && (
        <div id={hintId} className="text-sm text-stone-600 dark:text-stone-400">
          {hint}
        </div>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function PasswordField(
  props: Omit<TextFieldProps, "type" | "trailing">,
) {
  const [visible, setVisible] = useState(false);

  const toggle = (
    <button
      type="button"
      onClick={() => setVisible(!visible)}
      aria-pressed={visible}
      aria-label="Afficher le mot de passe"
      className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-200 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-brand-500 active:scale-90 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100 dark:focus-visible:outline-brand-300"
    >
      {visible ? <EyeOffIcon /> : <EyeIcon />}
    </button>
  );

  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      trailing={toggle}
    />
  );
}

type CheckboxFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "type" | "className"
> & {
  id: string;
  children: ReactNode;
  error?: string;
};

export function CheckboxField({
  id,
  children,
  error,
  ...inputProps
}: CheckboxFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex min-h-11 items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300">
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="size-4.5 shrink-0 cursor-pointer rounded-sm accent-brand-700 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 active:scale-95 dark:accent-brand-300 dark:scheme-dark dark:focus-visible:outline-brand-300"
          {...inputProps}
        />
        <label htmlFor={id} className="cursor-pointer py-2">
          {children}
        </label>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-brand-700 underline decoration-1 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:text-brand-900 dark:text-brand-300 dark:hover:text-brand-200 dark:focus-visible:outline-brand-300 dark:active:text-brand-400"
    >
      {children}{" "}
    </a>
  );
}

export function FormMessage({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: ReactNode;
}) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${messageTones[tone]}`}
    >
      <span className="mt-0.5 shrink-0">
        {tone === "error" ? <AlertIcon /> : <CheckIcon />}
      </span>
      <span>{children}</span>
    </p>
  );
}

export function ErrorSummary({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <FormMessage tone="error">
      {count === 1
        ? "Le formulaire contient 1 erreur, corrigez le champ signalé"
        : `Le formulaire contient ${count} erreurs. Corrigez les champs signalés`}
    </FormMessage>
  );
}

export function FormSeparator({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-sm text-stone-700 before:h-px before:flex-1 before:bg-stone-200 after:h-px after:flex-1 after:bg-stone-200 dark:text-stone-300 dark:before:bg-stone-700 dark:after:bg-stone-700">
      {children}
    </p>
  );
}
