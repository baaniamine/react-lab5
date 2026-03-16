import { useState } from 'react';

import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [celsius, setCelsius] = useState('');

  return (
    <div>
      <TemperatureInput
        temperature={celsius}
        onTemperatureChange={setCelsius}
      />
      <p>
        {celsius
          ? `Temperature saisie : ${celsius} C`
          : 'Aucune temperature saisie'}
      </p>
    </div>
  );
}

export default TemperatureConvertor;
