import { useState } from 'react';
import './ToggleSwitch.css';

function ToggleSwitch() {
  const [isOn, setIsOn] = useState(true);

  return (
    <label className="switch">
      <input 
        type="checkbox" 
        checked={isOn} 
        onChange={() => setIsOn(!isOn)} 
      />
        <span className="slider round"></span>
    </label>
  );
}

export default ToggleSwitch;  