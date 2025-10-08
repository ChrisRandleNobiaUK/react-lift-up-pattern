function LightPanel({ isLightOn, isFanOn, onLightToggle, onAllOff }) {
  return (
    <div>
      <h3>Light Control Panel</h3>
      <p>Light is: {isLightOn ? '💡 ON' : '⚫️ OFF'}</p>
      <p><i>(Fan status: {isFanOn ? 'On' : 'Off'})</i></p>
      
      <button onClick={onLightToggle}>Toggle Light</button>
      <button onClick={onAllOff} style={{ marginLeft: '10px' }}>
        Turn All Off
      </button>
    </div>
  );
}

export default LightPanel;