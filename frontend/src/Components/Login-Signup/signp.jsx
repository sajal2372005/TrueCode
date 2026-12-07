import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    const [isSlidingToLogin, setIsSlidingToLogin] = useState(false);

    const handleGoToLogin = () => {
        setIsSlidingToLogin(true);
        setTimeout(() => {
            navigate('/login');
        }, 220);
    };

    return (
        <main className="auth-screen">
            <div className="auth-stage">
                <aside className="floating-card floating-card--top" aria-hidden="true">
                    <span className="floating-card__mark">&lt;/&gt;</span>
                    <span>Build something<br />meaningful.</span>
                </aside>

                <section className="auth-card" aria-labelledby="signup-title">
                    <div className="brand">
                        <span className="brand__mark">TC</span>
                        <span>TrueCode</span>
                    </div>

                    <header className="auth-header">
                        <h1 id="signup-title">Create your account</h1>
                        <p>Start building your next big idea.</p>
                    </header>

                    <div
                        className={`auth-tabs ${!isSlidingToLogin ? 'is-signup' : ''}`}
                        role="tablist"
                        aria-label="Account type"
                    >
                        <span className="auth-tabs__glider" aria-hidden="true" />
                        <button
                            type="button"
                            className={`auth-tabs__tab ${isSlidingToLogin ? 'is-active' : ''}`}
                            role="tab"
                            aria-selected={isSlidingToLogin}
                            onClick={handleGoToLogin}
                        >
                            Log in
                        </button>
                        <button
                            type="button"
                            className={`auth-tabs__tab ${!isSlidingToLogin ? 'is-active' : ''}`}
                            role="tab"
                            aria-selected={!isSlidingToLogin}
                        >
                            Sign up
                        </button>
                    </div>

                    <form className="signup-form">
                        <div className="form-field">
                            <label htmlFor="signup-name">Full name</label>
                            <input id="signup-name" name="name" type="text" placeholder="Enter your full name" autoComplete="name" />
                        </div>
                        <div className="form-field">
                            <label htmlFor="signup-email">Email address</label>
                            <input id="signup-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                        </div>
                        <div className="form-field">
                            <label htmlFor="signup-password">Password</label>
                            <input id="signup-password" name="password" type="password" placeholder="Create a password" autoComplete="new-password" />
                        </div>

                        <fieldset className="role-field">
                            <legend>I am a...</legend>
                            <div className="role-options">
                                <button type="button" className="role-option is-selected" aria-pressed="true">Student</button>
                                <button type="button" className="role-option" aria-pressed="false">Educator</button>
                                <button type="button" className="role-option" aria-pressed="false">Recruiter</button>
                            </div>
                        </fieldset>

                        <button type="submit" className="primary-button">Create account <span aria-hidden="true">→</span></button>
                    </form>

                    <div className="social-divider"><span>or continue with</span></div>
                    <div className="social-buttons">
                        <button type="button" className="social-button"><span className="social-button__icon">GH</span> GitHub</button>
                        <button type="button" className="social-button"><span className="social-button__icon social-button__icon--google">G</span> Google</button>
                    </div>

                    <p className="auth-footer">
                        Already have an account?{" "}
                        <a
                            href="/login"
                            onClick={(e) => {
                                e.preventDefault();
                                handleGoToLogin();
                            }}
                        >
                            Log in
                        </a>
                    </p>
                </section>

                <aside className="floating-card floating-card--bottom" aria-hidden="true">
                    <span className="floating-card__status"><span /> Your next chapter</span>
                    <span className="floating-card__code">const future = yours;</span>
                </aside>
            </div>
        </main>
    );
}

export default Signup;