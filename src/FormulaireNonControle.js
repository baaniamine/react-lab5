import { useRef, useState } from 'react';

function FormulaireNonControle() {
  const nomRef = useRef(null);
  const emailRef = useRef(null);
  const [dernierEnvoi, setDernierEnvoi] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nom = nomRef.current.value;
    const email = emailRef.current.value;

    window.alert(`Nom : ${nom}, Email : ${email}`);
    setDernierEnvoi({ nom, email });
  };

  return (
    <div className="demo-panel">
      <form className="demo-form" onSubmit={handleSubmit}>
        <label className="field-group">
          <span>Nom</span>
          <input type="text" ref={nomRef} placeholder="Entrez votre nom" />
        </label>

        <label className="field-group">
          <span>Email</span>
          <input type="email" ref={emailRef} placeholder="Entrez votre email" />
        </label>

        <button type="submit">Envoyer</button>
      </form>

      <p className="helper-copy">
        <code>useRef</code> pointe directement sur l'element HTML pour lire la
        valeur au submit.
      </p>

      {dernierEnvoi ? (
        <p className="result-box">
          Dernier envoi : {dernierEnvoi.nom} ({dernierEnvoi.email})
        </p>
      ) : null}
    </div>
  );
}

export default FormulaireNonControle;
