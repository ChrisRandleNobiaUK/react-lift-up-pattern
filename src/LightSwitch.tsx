// The prop is named `onToggle` by convention (on + EventName)
function LightSwitch({ onToggle }) {
  return <button onClick={onToggle}>Toggle Light</button>;
}

export default LightSwitch;
