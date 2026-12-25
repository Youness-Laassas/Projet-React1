import React, { useEffect, useState } from "react";

export default function CTA({ title, text, email }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const openForm = () => {
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeForm = () => setIsOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="section section--cta">
        <div className="container">
          <div className="cta-box">
            <p className="cta-box__kicker">PRÊT POUR LE PROCHAIN SPRINT ?</p>
            <h2 className="cta-box__title">{title}</h2>
            <p className="cta-box__text">{text}</p>
            <button type="button" className="btn btn--primary" onClick={openForm}>
              Rejoindre la formation
            </button>
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={closeForm}>
          <div
            className="registration-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Fermer"
              onClick={closeForm}
            >
              ×
            </button>

            {!submitted ? (
              <>
                <p className="registration-modal__kicker">INSCRIPTION</p>
                <h2 id="registration-title">Rejoignez NAJM Sprint Hub</h2>
                <form className="registration-form" onSubmit={handleSubmit}>
                  <label>
                    Nom complet
                    <input type="text" name="name" required placeholder="Votre nom" />
                  </label>
                  <label>
                    Téléphone
                    <input type="tel" name="phone" required placeholder="+212..." />
                  </label>
                  <label>
                    Groupe
                    <select name="group" required defaultValue="">
                      <option value="" disabled>Choisir un groupe</option>
                      <option value="G1">G1</option>
                      <option value="G2">G2</option>
                    </select>
                  </label>
                  <button type="submit" className="btn btn--primary">
                    Confirmer mon inscription
                  </button>
                </form>
              </>
            ) : (
              <div className="registration-success" role="status">
                <span aria-hidden="true">✓</span>
                <h2 id="registration-title">Inscription envoyée</h2>
                <p>Votre demande a été enregistrée. À très bientôt chez NAJM.</p>
                <button type="button" className="btn btn--primary" onClick={closeForm}>
                  Fermer
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
