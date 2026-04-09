import './HomePage.css';
import { HomeHeader } from './HomeHeader';
import thermoIcon from '../../assets/images/thermo-icon.png';
import searchIcon from '../../assets/images/search1-icon.png';
import historicalIcon from '../../assets/images/database-icon.png';
import terminalIcon from '../../assets/images/terminal-icon.png';

function HomePage() {
  return (
    <>
      <HomeHeader />
      <div className="home-page">
        <h1 className="control-panel-header">Control Panel</h1>
        <p className="control-panel-subheader">Select a system to access remote lab equipment and monitoring tools</p>

        <div className="control-panel-grid">
          <div className="control-panel-container julabo-chiller-container">
            <span className="chiller-icon-container">
              <img className="chiller-icon-image" src={thermoIcon} alt="Julabo Chiller icon" />
            </span>
            <div className="item-title">Julabo Chiller</div>
            <div className="item-description">Control and monitor chiller temperature settings remotely</div>
            <a href="/chiller-control" className="item-link">
              Access Chiller Control
            </a>
          </div>

          <div className="control-panel-container current-tests-container">
            <span className="current-tests-icon-container">
              <img className="current-tests-icon-image" src={searchIcon} alt="Current Tests icon" />
            </span>
            <div className="item-title">Current Tests</div>
            <div className="item-description">Monitor active sensor and detector tests in real-time</div>
            <a href="/current-tests" className="item-link">
              View Current Tests
            </a>
          </div>

          <div className="control-panel-container historical-container">
            <span className="historical-icon-container">
              <img className="historical-icon-image" src={historicalIcon} alt="Historical Results icon" />
            </span>
            <div className="item-title">Historical Results</div>
            <div className="item-description">Access database of past test results and analytics</div>
            <a href="/historical-results" className="item-link">
              View Database
            </a>
          </div>

          <div className="control-panel-container terminal-container">
            <span className="terminal-icon-container">
              <img className="terminal-icon-image" src={terminalIcon} alt="Terminal Access icon" />
            </span>
            <div className="item-title">Terminal Access</div>
            <div className="item-description">Command-line interface for direct lab machine access</div>
            <a href="/terminal-access" className="item-link">
              Open Terminal
            </a>
          </div>
        </div>

        <div className="system-note">
          <span>Note:</span> This remote control system allows you to operate lab equipment and access monitoring systems away from the physical laboratory. All actions are logged for security and compliance purposes.
        </div>

        <div className="reset-warning">
          <div>
            <span>Warning:</span> Use the reset button only when systems are not functioning properly. This will restart critical lab equipment and clear any error states.
          </div>
          <button className="reset-button">Reset Lab System</button>
        </div>
      </div>
    </>
  );
}

export default HomePage;