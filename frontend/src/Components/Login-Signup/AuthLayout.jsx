import { Outlet, useLocation } from "react-router-dom";
import AuthTabs from "./AuthTabs";

function AuthLayout() {
  const isSignup = useLocation().pathname === "/signup";

  return (
    <main className="auth-screen">
      <div className="auth-stage">
        {/* Top Floating Card */}
        {isSignup ? (
          <aside className="floating-card floating-card--top" aria-hidden="true">
            <span className="floating-card__mark">&lt;/&gt;</span>
            <span>Build something<br />meaningful.</span>
          </aside>
        ) : (
          <aside className="floating-card floating-card--top" aria-hidden="true">
            <span className="floating-card__mark">sorting.js</span>
            <span>
              function mergeSort(arr)<br />
              if (arr.length &lt;= 1)<br />
              ...<br />
              {"}"}
            </span>
          </aside>
        )}

        <section className="auth-card">
          <div className="brand">
            <span className="brand__mark">TC</span>
            <span>TrueCode</span>
          </div>

          <header className="auth-header">
            <h1>{isSignup ? "Create your account" : "Welcome Back"}</h1>
            <p>Start building your next big idea.</p>
          </header>

          {/* Stays mounted across routes -> smooth CSS glide! */}
          <AuthTabs />

          {/* Renders either Login form or Signup form */}
          <Outlet />
        </section>

        {/* Bottom Floating Card */}
        {isSignup ? (
          <aside className="floating-card floating-card--bottom" aria-hidden="true">
            <span className="floating-card__status"><span /> Your next chapter</span>
            <span className="floating-card__code">const future = yours;</span>
          </aside>
        ) : (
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
        )}
      </div>
    </main>
  );
}

export default AuthLayout;