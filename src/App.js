import { useState } from 'react';

import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import Profil from './Profil';
import TemperatureConvertor from './TemperatureConvertor';
import { UtilisateurContext } from './UtilisateurContext';

function App() {
  const [utilisateur, setUtilisateur] = useState({
    nom: 'Alice',
    connecte: true,
  });

  return (
    <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
      <main className="app">
        <h1>TP React debutant</h1>

        <section>
          <h2>Formulaire Controle</h2>
          <FormulaireControle />
        </section>

        <section>
          <h2>Formulaire Non-Controle</h2>
          <FormulaireNonControle />
        </section>

        <section>
          <h2>Lifting State Up</h2>
          <TemperatureConvertor />
        </section>

        <section>
          <h2>Profil Utilisateur</h2>
          <Profil />
        </section>
      </main>
    </UtilisateurContext.Provider>
  );
}

export default App;
