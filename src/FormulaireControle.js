import { useState } from 'react';

function FormulaireControle() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [dernierEnvoi, setDernierEnvoi] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert(`Nom : ${nom}, Email : ${email}`);
    setDernierEnvoi({ nom, email });
  };

  return (
    <div className="demo-panel">
      <form className="demo-form" onSubmit={handleSubmit}>
        <label className="field-group">
          <span>Nom</span>
          <input
            type="text"
            value={nom}
            onChange={(event) => setNom(event.target.value)}
            placeholder="Entrez votre nom"
          />
        </label>

        <label className="field-group">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Entrez votre email"
          />
        </label>

        <button type="submit">Envoyer</button>
      </form>

      <p className="helper-copy">
        <code>value</code> lit le state et <code>onChange</code> le met a jour
        a chaque frappe.
      </p>

      {dernierEnvoi ? (
        <p className="result-box">
          Dernier envoi : {dernierEnvoi.nom} ({dernierEnvoi.email})
        </p>
      ) : null}
    </div>
  );
}

export default FormulaireControle;
