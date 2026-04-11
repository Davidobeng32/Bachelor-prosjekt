import './JulaboHeader.css';
import leftArrow from '../../assets/images/left-arrow-icon.png';

export function JulaboHeader() {
  return (
    <div className="julabo-header">
      <div className="julabo-header-grid">
        <a className="back-link" href="/">
          <img
            className="left-arrow-icon"
            src={leftArrow}
            alt="Left Arrow"
          />
          Back
        </a>
        <div className="header-title">
          Julabo Chiller Control
        </div>
      </div>
    </div>
  );
}