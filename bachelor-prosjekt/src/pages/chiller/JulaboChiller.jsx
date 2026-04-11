import './JulaboChiller.css';
import { JulaboHeader } from './JulaboHeader';
import ToggleSwitch from './ToggleSwitch';
import temperatureIcon from '../../assets/images/thermometer-icon.png';
import powerOnIcon from '../../assets/images/power-on-icon.png';

function JulaboChiller() {
  return (
    <>
      <JulaboHeader />
      <div className="julabo-chiller-page">
        <div className="julabo-chiller-grid">
          <div className="temperature-container">
            <div className="temperature-title">
              <img className="temperature-icon" src={temperatureIcon} alt="Temperature Icon" />
              Temperature Monitor
            </div>

            <div className="temperature-description">
              Real-time temperature display
            </div>

            <div className="temperature-display">
              <div className="temperature-header">CURRENT TEMPERATURE</div>
              <div className="temperature-value">20.0 &#8451;</div>
              <div className="temperature-status">At Target</div>
            </div>

            <div className="temperature-target">
              <div className="target-header">TARGET TEMPERATURE</div>
              <div className="target-value">20.0 &#8451;</div>
            </div>

            <div className="power-status">
              <div className="left-section">
                <img
                  className="power-on-icon"
                  src={powerOnIcon}
                  alt="Power On Icon"
                />
                <div>Power Status</div>
              </div>
              <div className="right-section">ON</div>
            </div>
          </div>

          <div className="temperature-container">
            <div className="temperature-title">Control Settings</div>
            <div className="temperature-description">Adjust chiller parameters</div>

            <div className="control-power">
              <div className="left-section">
                Chiller Power
                <div className="control-power-description">Turn the chiller on or off</div>
              </div>
              <ToggleSwitch />
            </div>

            <div className="temperature-text">
              Set Target Temperature &#40;&#176;C&#41;
            </div>
            <input
              className="temperature-input-field"
              type="number"
              min="-10"
              max="50"
              step="0.1"
              defaultValue="20"
            />
            <div className="control-power-description">
              Range&#58; &minus;10&#176;C to 50&#176;C
            </div>

            <div className="temperature-text">
              Temperature Slider
            </div>
            <div className="range">
              <input
                type="range"
                id="range1"
                min="-10"
                max="50"
                step="0.1"
                defaultValue="20.0"
              />
            </div>
            <div className="range-labels">
              <div className="control-power-description">&minus;10&#176;C</div>
              <div className="control-power-description">- -</div>
              <div className="control-power-description">50&#176;C</div>
            </div>
            <div className="temperature-text">
              Temperature Presets
            </div>
            <div className="preset-buttons-container">
              <button className="preset-button">4&#176;C</button>
              <button className="preset-button">20&#176;C</button>
              <button className="preset-button">25&#176;C</button>
            </div>
          </div>
        </div>
        
        <div className="remote-control-info">
          <span>Remote Control Active:</span> You are controlling the Julabo chiller remotely. Temperature changes may take several minutes to stabilize. All adjustments are logged and monitored.
        </div>
      </div>
    </>
  );
}

export default JulaboChiller;