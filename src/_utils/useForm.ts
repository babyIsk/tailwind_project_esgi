import {
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";

export type FormErrors<Values> = Partial<Record<keyof Values, string>>;

export function useForm<Values extends Record<string, string | boolean>>(
  initialValues: Values,
  validate: (values: Values) => FormErrors<Values>,
) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors<Values>>({});
  const [submitFailed, setSubmitFailed] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, type, checked, value } = event.target;
    const next = {
      ...values,
      [name]: type === "checkbox" ? checked : value,
    } as Values;
    setValues(next);

    const fresh = validate(next);
    setErrors((previous) => {
      const kept: FormErrors<Values> = {};
      for (const key of Object.keys(previous) as (keyof Values)[]) {
        if (previous[key] && fresh[key]) kept[key] = fresh[key];
      }
      return kept;
    });
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const name = event.target.name as keyof Values;
    setErrors((previous) => ({ ...previous, [name]: validate(values)[name] }));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
    onValid: (values: Values) => void,
  ) {
    event.preventDefault();
    const found = validate(values);
    const firstInvalid = Object.keys(found)[0];
    setErrors(found);
    setSubmitFailed(Boolean(firstInvalid));

    if (firstInvalid) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
    } else {
      onValid(values);
    }
  }

  function field(name: keyof Values & string) {
    return {
      name,
      value: String(values[name]),
      onChange: handleChange,
      onBlur: handleBlur,
      error: errors[name],
    };
  }

  const errorCount = submitFailed
    ? Object.values(errors).filter(Boolean).length
    : 0;

  return {
    values,
    setValues,
    errors,
    errorCount,
    field,
    handleChange,
    handleSubmit,
  };
}
