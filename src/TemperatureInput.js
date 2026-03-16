function TemperatureInput({ temperature, onTemperatureChange }) {
  return (
    <input
      type="number"
      value={temperature}
      onChange={(e) => onTemperatureChange(e.target.value)}
      placeholder="Temperature C"
    />
  );
}

export default TemperatureInput;
