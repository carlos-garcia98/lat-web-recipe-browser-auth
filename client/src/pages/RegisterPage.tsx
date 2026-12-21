import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormWithValidation } from "../hooks/useFormWithValidation";
import { registerUser } from "../utils/api";

export default function RegisterPage() {
  const { values, errors, isValid, handleChange } = useFormWithValidation();
  const navigate = useNavigate();

  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!isValid) return;

    try {
      await registerUser(values.email, values.password);
      navigate("/login");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Algo salió mal");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1 className="form__title">Registrate</h1>
      <div className="form__input-container">
        <label className="form__label">
          Email:
          <input className="form__input" name="email" type="email" required value={values.email ?? ""} onChange={handleChange} />
        </label>
        <label className="form__label">
          Password:
          <input className="form__input" name="password" type="password" minLength={8} required value={values.password ?? ""} onChange={handleChange} />
        </label>
        {errors.message && <p className="form__error">{errors.message}</p>}
      </div>
      <button className="form__submit-btn" type="submit" disabled={!isValid}>Enviar</button>
      {submitError && <p className="form__error">{submitError}</p>}
    </form>
  )
}