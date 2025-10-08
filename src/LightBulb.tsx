function LightBulb({ isLit }) {
  return (
    <div>
      <h2>The light is {isLit ? 'ON' : 'OFF'}</h2>
      <div style={{ fontSize: '100px' }}>{isLit ? '💡' : '⚫️'}</div>
    </div>
  );
}

export default LightBulb;
