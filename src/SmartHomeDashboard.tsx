import React, { useState } from 'react';
import LightPanel from './LightPanel';
import FanPanel from './FanPanel';

function SmartHomeDashboard() {
  // 1. State for both children is held in the parent.
  const [isLightOn, setIsLightOn] = useState(false);
  const [isFanOn, setIsFanOn] = useState(false);

  // 2. Handler functions are defined in the parent.
  const handleLightToggle = () => setIsLightOn(prev => !prev);
  const handleFanToggle = () => setIsFanOn(prev => !prev);
  
  // This function affects BOTH children's states.
  const handleAllOff = () => {
    setIsLightOn(false);
    setIsFanOn(false);
  };

  return (
    <div>
      <h1>Smart Home Dashboard</h1>
      <hr />
      {/* 3. State and handlers are passed down to the relevant children. */}
      <LightPanel
        isLightOn={isLightOn}
        isFanOn={isFanOn} // Pass fan state so the light panel knows its status
        onLightToggle={handleLightToggle}
        onAllOff={handleAllOff} // Pass the "master off" function
      />
      <hr />
      <FanPanel
        isFanOn={isFanOn}
        onFanToggle={handleFanToggle}
      />
    </div>
  );
}

export default SmartHomeDashboard;