import { useState } from 'react';
import LightBulb from './LightBulb';
import LightSwitch from './LightSwitch';

function Room() {
  // 1. State is "lifted up" to the parent component.
  const [isLit, setIsLit] = useState(false);

  // 2. The function to change the state also lives here.
  const toggleLight = () => {
    setIsLit((prevIsLit) => !prevIsLit);
  };

  return (
    <div>
      {/* 3. The state value is passed down to the display component. */}
      <LightBulb isLit={isLit} />

      {/* 4. The function is passed down to the event component. */}
      <LightSwitch onToggle={toggleLight} />
    </div>
  );
}

export default Room;
