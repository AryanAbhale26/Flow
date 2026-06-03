import { UserButton } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import React from 'react';

export default async function Home() {
  const { userId } = await auth();

  return (
    <main style={styles.container}>
      <nav style={styles.nav}>
        <a href="/" style={styles.brand}>
          SaaS Starter
        </a>
        <div style={styles.authActions}>
          {userId ? (
            <UserButton />
          ) : (
            <>
            <a href="/sign-in" style={styles.navLink}>
              Sign in
            </a>
            <a href="/sign-up" style={styles.navCta}>
              Sign up
            </a>
            </>
          )}
        </div>
      </nav>

      <div style={styles.hero}>
        <div style={styles.badge}>Authentication Ready</div>
        <h1 style={styles.title}>
          Sign in and start using <span style={styles.gradient}>your app</span>
        </h1>
        <p style={styles.subtitle}>
          Create an account or log in with Clerk. Your profile is saved to the database automatically after authentication.
        </p>

        <div style={styles.ctaGroup}>
          <a href="/sign-up" style={styles.primaryCta}>
            Create account
          </a>
          <a href="/sign-in" style={styles.secondaryCta}>
            Log in
          </a>
        </div>
      </div>

      <section id="features" style={styles.grid}>
        <div style={styles.card}>
          <div style={styles.icon}>A</div>
          <h3 style={styles.cardTitle}>Clerk Auth</h3>
          <p style={styles.cardText}>Sign in and sign up pages are wired into the app with a clear entry point.</p>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>DB</div>
          <h3 style={styles.cardTitle}>Database Sync</h3>
          <p style={styles.cardText}>Authenticated user profiles are saved with Drizzle after login or registration.</p>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>UI</div>
          <h3 style={styles.cardTitle}>Account Controls</h3>
          <p style={styles.cardText}>Signed-in users see their account menu. Signed-out users see login and signup actions.</p>
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#09090b',
    color: '#fafafa',
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
    padding: '2rem',
    boxSizing: 'border-box',
  },
  nav: {
    width: '100%',
    maxWidth: '1000px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    marginBottom: '4rem',
  },
  brand: {
    color: '#fafafa',
    fontSize: '1rem',
    fontWeight: 700,
    textDecoration: 'none',
  },
  authActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  navLink: {
    color: '#d4d4d8',
    fontSize: '0.875rem',
    fontWeight: 600,
    textDecoration: 'none',
    padding: '0.625rem 0.75rem',
  },
  navCta: {
    padding: '0.625rem 1rem',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    color: '#09090b',
    fontSize: '0.875rem',
    fontWeight: 700,
    textDecoration: 'none',
  },
  hero: {
    textAlign: 'center',
    maxWidth: '800px',
    marginBottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  badge: {
    display: 'inline-block',
    padding: '0.5rem 1rem',
    borderRadius: '9999px',
    backgroundColor: '#27272a',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#38bdf8',
    marginBottom: '1.5rem',
    border: '1px solid #3f3f46',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 800,
    lineHeight: 1.2,
    margin: '0 0 1rem 0',
  },
  gradient: {
    background: 'linear-gradient(to right, #38bdf8, #818cf8, #c084fc)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#a1a1aa',
    lineHeight: 1.6,
    margin: '0 0 2rem 0',
    maxWidth: '620px',
  },
  ctaGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1rem',
  },
  primaryCta: {
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    backgroundColor: '#38bdf8',
    color: '#09090b',
    fontWeight: 700,
    textDecoration: 'none',
  },
  secondaryCta: {
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    color: '#fafafa',
    fontWeight: 700,
    textDecoration: 'none',
    border: '1px solid #3f3f46',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '2rem',
    width: '100%',
    maxWidth: '1000px',
  },
  card: {
    backgroundColor: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '8px',
    padding: '1.5rem',
  },
  icon: {
    width: '2.25rem',
    height: '2.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    backgroundColor: '#27272a',
    color: '#38bdf8',
    fontSize: '0.875rem',
    fontWeight: 800,
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
  },
  cardText: {
    fontSize: '0.875rem',
    color: '#a1a1aa',
    lineHeight: 1.5,
    margin: 0,
  },
};
