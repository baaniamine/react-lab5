import { useContext } from 'react';

import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
  const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);

  const deconnexion = () => {
    setUtilisateur({ nom: '', connecte: false });
  };

  const reconnexion = () => {
    setUtilisateur({ nom: 'Alice', connecte: true });
  };

  return (
    <div className="profile-card">
      {utilisateur.connecte ? (
        <>
          <p className="profile-status">Connecte</p>
          <h3>Bienvenue, {utilisateur.nom}</h3>
          <p className="helper-copy">
            Ce bouton modifie l'etat global fourni par le contexte.
          </p>
          <button type="button" onClick={deconnexion}>
            Se deconnecter
          </button>
        </>
      ) : (
        <>
          <p className="profile-status profile-status--off">Non connecte</p>
          <h3>Veuillez vous connecter.</h3>
          <p className="helper-copy">
            Cliquez ci-dessous pour remettre l'utilisateur dans le contexte.
          </p>
          <button type="button" onClick={reconnexion}>
            Se reconnecter
          </button>
        </>
      )}
    </div>
  );
}

export default Profil;
