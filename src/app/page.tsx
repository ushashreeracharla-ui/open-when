
export default function Home() {
  return (
    <main className="palace-home">
      <div className="desktop-hero">

        <img
          src="/images/palace-bg.png"
          alt="Open When royal palace"
          className="desktop-image"
        />

        <img
          src="/images/palace-bg-mobile.png"
          alt="Open When mobile royal palace"
          className="mobile-image"
        />

        <a
          href="/personalize"
          className="desktop-open-button"
          aria-label="Open your letter"
        />

      </div>
    </main>
  );
}
