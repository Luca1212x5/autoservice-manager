import { useState } from "react";
import { TIPURI_SERVICII } from "../constants.js";
import styles from "./TaskForm.module.css";

const TITLU_MAX = 100;
const GOL = { interventie: "", serviceType: "Mechanics", categorie_id: null, completed: false };

export default function TaskForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Deschide Fișă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [interventie, setInterventie] = useState(initial.interventie);
  const [serviceType, setServiceType] = useState(initial.serviceType);
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [completed, setCompleted] = useState(Boolean(initial.completed));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const text = interventie.trim();
    if (text === "") return "Descrierea intervenției este obligatorie.";
    if (text.length > TITLU_MAX) return `Descrierea are maximum ${TITLU_MAX} caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        interventie: interventie.trim(),
        serviceType,
        categorie_id: categorieId,
        completed,
      });
      if (resetDupaSalvare) {
        setInterventie(GOL.interventie);
        setServiceType(GOL.serviceType);
        setCategorieId(GOL.categorie_id);
        setCompleted(GOL.completed);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <div className={styles.row}>
        <label className={styles.group}>
          <span>Intervenție auto</span>
          <input
            type="text"
            value={interventie}
            onChange={(e) => setInterventie(e.target.value)}
            placeholder="Ex: Schimb ulei B58 - BMW M240i"
            maxLength={TITLU_MAX}
            aria-invalid={Boolean(eroare)}
            data-testid="form-title"
          />
        </label>

        <label className={styles.group}>
          <span>Departament</span>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            data-testid="form-serviceType"
          >
            {TIPURI_SERVICII.map((tip) => (
              <option key={tip.value} value={tip.value}>
                {tip.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.group}>
          <span>Categorie vehicul</span>
          <select
            value={categorieId ?? ""}
            onChange={(e) =>
              setCategorieId(e.target.value === "" ? null : Number(e.target.value))
            }
            data-testid="form-categorie_id"
          >
            <option value="">Fără categorie</option>
            {categorii.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nume}
              </option>
            ))}
          </select>
        </label>

        {arataStatus && (
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              data-testid="form-completed"
            />
            <span>Finalizată</span>
          </label>
        )}

        <button type="submit" disabled={trimite} data-testid="form-submit" className="btn">
          {trimite ? "Se salvează..." : submitLabel}
        </button>
      </div>

      {eroare && (
        <p className={`error ${styles.errorMsg}`} data-testid="form-error">
          {eroare}
        </p>
      )}
    </form>
  );
}