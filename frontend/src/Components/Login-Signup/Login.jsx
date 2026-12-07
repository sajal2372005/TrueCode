import { useState } from 'react';
import { useNavigate,useLocation } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSlidingToSignup, setIsSlidingToSignup] = useState(false);
  const [Email,setEmail] = useState(location.state && location.state.email ? location.state.email : '');
  const [Password,setPassword] = useState(location.state && location.state.password ? location.state.password : '');

  const codeSnipper = `function mergeSort(arr)`;
  const codeSnipper2 = `if (arr.length <= 1)`;
  const codeSnipper3 = `...`;
  const codeSnipper4 = `}`;

  const handleGoToSignup = () => {
    setIsSlidingToSignup(true);
    setTimeout(() => {
      navigate('/signup',{
        state:{
            email: Email,
            password: Password
        }
      });
    }, 220);
  };

  return (
    <main className="auth-screen">
      <div className="auth-stage">
        <aside className="floating-card floating-card--top" aria-hidden="true">
          <span className="floating-card__mark">sorting.js</span>
          <span>
            {codeSnipper}<br />
            {codeSnipper2}<br />
            {codeSnipper3}<br />
            {codeSnipper4}
          </span>
        </aside>

        <section className="auth-card" aria-labelledby="login-title">
          <div className="brand">
            <span className="brand__mark">TC</span>
            <span>TrueCode</span>
          </div>

          <header className="auth-header">
            <h1 id="login-title">Welcome Back</h1>
            <p>Start building your next big idea.</p>
          </header>

          <div
            className={`auth-tabs ${isSlidingToSignup ? 'is-signup' : ''}`}
            role="tablist"
            aria-label="Account type"
          >
            <span className="auth-tabs__glider" aria-hidden="true" />
            <button
              type="button"
              className={`auth-tabs__tab ${!isSlidingToSignup ? 'is-active' : ''}`}
              role="tab"
              aria-selected={!isSlidingToSignup}
            >
              Log in
            </button>
            <button
              type="button"
              className={`auth-tabs__tab ${isSlidingToSignup ? 'is-active' : ''}`}
              role="tab"
              aria-selected={isSlidingToSignup}
              onClick={handleGoToSignup}
            >
              Sign up
            </button>
          </div>

          <form className="signup-form">
            <div className="form-field">
              <label htmlFor="full-name">Email Address</label>
              <input id="full-name" name="name" type="text" value={Email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your full name" autoComplete="name" />
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={Password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" />
            </div>

            <button type="submit" className="primary-button">
              Log in <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="social-divider"><span>or continue with</span></div>
          <div className="social-buttons">
            <button type="button" className="social-button"><span className="social-button__icon">GH</span> GitHub</button>
            <button type="button" className="social-button"><span className="social-button__icon social-button__icon--google">G</span> Google</button>
          </div>

          <p className="auth-footer">
            Don't have an account?{" "}
            <a
              href="/signup"
              onClick={(e) => {
                e.preventDefault();
                handleGoToSignup();
              }}
            >
              Sign up
            </a>
          </p>
        </section>

        <aside className="floating-card floating-card--bottom floating-test-card" aria-hidden="true">
          <div className="floating-test-card__line floating-test-card__line--passing">
            <span className="floating-test-card__check">✓</span>
            <span>4 of 5 tests passing</span>
          </div>
          <div className="floating-test-card__line floating-test-card__line--running">
            <span className="floating-test-card__bullet" />
            <span>1 running...</span>
          </div>
          <div className="floating-test-card__progress" role="presentation">
            <span />
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Login;