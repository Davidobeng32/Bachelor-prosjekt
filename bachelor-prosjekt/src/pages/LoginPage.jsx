import './LoginPage.css';
import { ShootingStar } from '../effects/ShootingStar';

function Loginpage() {
  return (
    <>
      <ShootingStar />

      <div className="login-container">
        <div>
          <h1 className="signIn-header">Sign In</h1>
        </div>
        <div>
          <p className="under-header">Remote Lab Control System</p>
        </div>
        <form>
          <div className="input-container">
            <label htmlFor="username" className="input-label">Username</label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              className="input-field"
              required
            />
          </div>

          <div className="input-container">
            <label htmlFor="password" className="input-label">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="input-field"
              required
            />
          </div>

          <a href="/forgot-password"><p className="forgot-password">Forgot password?</p></a>
          <button type="submit" className="sign-in-button">Sign In</button>
        </form>
      </div>
    </>
  );
}

export default Loginpage;