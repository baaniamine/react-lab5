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
      <div className="page-shell">
        <header className="hero-card">
          <p className="eyebrow">TP React debutant</p>
          <h1>Formulaires, partage d'etat et contexte React</h1>
          <p className="hero-copy">
            Cette application reprend le TP etape par etape avec des exemples
            interactifs directement affiches dans la meme interface.
          </p>

          <ul className="objective-list">
            <li>creer des formulaires simples</li>
            <li>partager des donnees entre des composants</li>
            <li>utiliser le contexte React pour gerer des infos globales</li>
          </ul>

          <div className="meta-row">
            <span className="meta-pill">Port 3000</span>
            <span className="meta-pill">CRA + React 18</span>
            <span className="meta-pill">TP realise</span>
          </div>
        </header>

        <main className="steps-grid">
          <section className="step-card">
            <p className="step-tag">Etape 1</p>
            <h2>Creer le projet React</h2>
            <p>
              Le projet est prepare pour demarrer avec <code>npm start</code>
              et il est force sur le port <code>3000</code> via le fichier
              <code>.env</code>.
            </p>

            <div className="command-box">
              <code>npm install</code>
              <code>npm start</code>
            </div>
          </section>

          <section className="step-card">
            <p className="step-tag">Etape 2</p>
            <h2>Formulaire controle</h2>
            <p>
              Les champs sont relies au state avec <code>useState</code>. La
              valeur affichee suit toujours l'etat React.
            </p>
            <FormulaireControle />
          </section>

          <section className="step-card">
            <p className="step-tag">Etape 3</p>
            <h2>Formulaire non controle</h2>
            <p>
              Ici, React lit les valeurs avec <code>useRef</code> uniquement au
              moment de la soumission.
            </p>
            <FormulaireNonControle />
          </section>

          <section className="step-card">
            <p className="step-tag">Etape 4</p>
            <h2>Assembler les composants dans App.js</h2>
            <p>
              Les deux formulaires sont importes dans le composant principal
              pour etre affiches dans une seule page.
            </p>

            <ul className="mini-list">
              <li>
                import de <code>FormulaireControle</code>
              </li>
              <li>
                import de <code>FormulaireNonControle</code>
              </li>
              <li>structure de page pour suivre le TP</li>
            </ul>
          </section>

          <section className="step-card step-card--wide">
            <p className="step-tag">Etapes 5 et 6</p>
            <h2>Partager l'etat entre parent et enfant</h2>
            <p>
              Le composant parent conserve la temperature et la transmet a
              <code> TemperatureInput</code> pour illustrer le lifting state up.
            </p>
            <TemperatureConvertor />
          </section>

          <section className="step-card step-card--wide">
            <p className="step-tag">Etapes 7 et 8</p>
            <h2>Creer puis fournir un contexte utilisateur</h2>
            <p>
              Le profil lit les donnees globales avec <code>useContext</code> et
              modifie l'utilisateur sans passer de props a travers plusieurs
              niveaux.
            </p>
            <Profil />
          </section>
        </main>
      </div>
    </UtilisateurContext.Provider>
  );
}

export default App;
