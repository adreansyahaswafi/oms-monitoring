import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assets/images/logo.png";
import { LoginIllustration } from "@/components/icons";
import { ParticleBackground } from "@/components/particle";
import { dashboardSummary } from "@/lib/mock-data";

const loginSummary = [
  {
    label: "Total Orders",
    value: dashboardSummary[0].value,
    changeLabel: dashboardSummary[0].changeLabel
  },
  {
    label: "Successful",
    value: dashboardSummary[1].value,
    changeLabel: dashboardSummary[1].changeLabel
  },
  {
    label: "Failed",
    value: dashboardSummary[2].value,
    changeLabel: dashboardSummary[2].changeLabel
  }
];

export default function LoginPage() {
  return (
    <main className="login-shell">
      <section className="login-hero">
        <div className="brand-mark login-brand-mark">
          <span className="brand-mark__icon brand-mark__icon--image">
            <Image src={logo} alt="Telkomsel logo" className="brand-logo" priority />
          </span>
          <div>
            <strong>OMS</strong>
            <p>Monitoring Dashboard</p>
          </div>
        </div>

        <div className="login-hero__copy">
          <h1>Welcome Back!</h1>
          <p>
            Sign in to continue monitoring your OMS operations in real-time with
            operational visibility, SLA control, and incident awareness.
          </p>
        </div>

        <div className="login-hero__visual">
          <LoginIllustration />
        </div>

        <div className="login-hero__stats">
          {loginSummary.map((item) => (
            <article key={item.label} className="hero-stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.changeLabel}</small>
            </article>
          ))}
        </div>

        <p className="login-hero__footer">
          © 2026 OMS Monitoring Dashboard. All rights reserved.
        </p>
      </section>

      <section className="login-panel">
        <ParticleBackground
          className="login-panel__particles"
          particleCount={50}
          particleColor="rgba(255,255,255,0.42)"
          particleSize={2}
          speed={0.5}
        />
        <div className="login-card">
          <div className="login-card__header">
            <h2>Sign In</h2>
            <p>Enter your credentials to access your monitoring account.</p>
          </div>

          <form className="login-form">
            <label>
              <span>Email Address</span>
              <input className="login-text-input" type="email" placeholder="you@example.com" />
            </label>

            <label>
              <span>Password</span>
              <input className="login-text-input" type="password" placeholder="Enter your password" />
            </label>

            <div className="login-form__row">
              <label className="checkbox">
                <input type="checkbox" className="checkbox__input" />
                <span className="checkbox__label">Remember me</span>
              </label>
              <button type="button" className="text-button">
                Forgot password?
              </button>
            </div>

            <Link href="/dashboard" className="primary-button">
              Sign In
            </Link>
          </form>
        </div>
      </section>
    </main>
  );
}
