function FanPanel({ isFanOn, onFanToggle }) {
  return (
    <div>
      <h3>Fan Control Panel</h3>
      <p>Fan is: {isFanOn ? '💨 ON' : '⚫️ OFF'}</p>
      <button onClick={onFanToggle}>Toggle Fan</button>
    </div>
  );
}

export default FanPanel;