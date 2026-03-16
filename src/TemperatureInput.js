function TemperatureInput({ temperature, onTemperatureChange }) {
  return (
    <label className="field-group">
      <span>Temperature en degres Celsius</span>
      <input
        type="number"
        value={temperature}
        onChange={(event) => onTemperatureChange(event.target.value)}
        placeholder="Temperature en C"
      />
    </label>
  );
}

export default TemperatureInput;
