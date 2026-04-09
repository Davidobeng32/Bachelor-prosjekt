import './HomeHeader.css';
import logoutIcon from '../../assets/images/logout-icon.png';

export function HomeHeader() {
  return (
    <div className="header">
      <div className="left-section">
        Remote Lab Control System
      </div>
      <a className="logout-link" href="/login">
        <img src={logoutIcon} alt="Logout Icon" className="icon-image logout-icon" />
        Logout
      </a>
    </div>
  );
}