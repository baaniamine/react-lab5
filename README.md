# Lab 5 React - Formulaires et Contexte

Application React realisee a partir du TP fourni. Le projet montre pas a pas :

- un formulaire controle avec `useState`
- un formulaire non controle avec `useRef`
- le partage d'etat entre un parent et un enfant
- l'utilisation de `createContext` et `useContext`

## Lancement local

Le projet est configure pour tourner sur le port `3000`.

```powershell
npm install
npm start
```

Si les dependances existent deja localement, `npm start` suffit.

## Etapes implementees

1. creation de la base React
2. composant `FormulaireControle`
3. composant `FormulaireNonControle`
4. integration des formulaires dans `App.js`
5. composant `TemperatureInput`
6. composant `TemperatureConvertor`
7. creation de `UtilisateurContext`
8. composant `Profil` consomme via un `Provider`

## Structure principale

- `src/App.js`
- `src/FormulaireControle.js`
- `src/FormulaireNonControle.js`
- `src/TemperatureInput.js`
- `src/TemperatureConvertor.js`
- `src/UtilisateurContext.js`
- `src/Profil.js`

## Scripts

- `npm start`
- `npm run build`
- `npm test`
