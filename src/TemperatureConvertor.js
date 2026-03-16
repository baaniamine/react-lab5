import { useState } from 'react';

import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [celsius, setCelsius] = useState('');

  return (
    <div className="converter-card">
      <TemperatureInput
        temperature={celsius}
        onTemperatureChange={setCelsius}
      />

      <div className="temperature-output">
        {celsius ? (
          <>
            <p className="temperature-value">{celsius} degres C</p>
            <p className="helper-copy">
              La valeur est stockee dans le parent puis reenvoyee a l'enfant.
            </p>
          </>
        ) : (
          <p className="helper-copy">Aucune temperature saisie.</p>
        )}
      </div>
    </div>
  );
}

export default TemperatureConvertor;
