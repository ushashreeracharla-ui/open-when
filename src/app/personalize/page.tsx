
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PersonalizePage() {
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [personalNote, setPersonalNote] = useState("");
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    sessionStorage.setItem(
      "openWhenDetails",
      JSON.stringify({
        yourName,
        partnerName,
        personalNote,
      })
    );

    router.push("/emotions");
  }

  return (
    <main className="personalize-page">
      <div className="personalize-card">

        <a href="/" className="back-link">
          ← Back to the palace
        </a>

        <div className="personalize-crown">♛</div>

        <p className="personalize-label">
          YOUR STORY BEGINS HERE
        </p>

        <h1>
          A letter, made <em>for you.</em>
        </h1>

        <p className="personalize-description">
          Every beautiful love story has two people.
          Tell us a little about yours.
        </p>

        <div className="gold-divider">✦ ❧ ✦</div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="yourName">Your name</label>

          <input
            id="yourName"
            type="text"
            placeholder="The name you go by..."
            value={yourName}
            onChange={(e) => {
              setYourName(e.target.value);
              setSaved(false);
            }}
            maxLength={40}
            required
          />

          <label htmlFor="partnerName">
            Your partner's name
          </label>

          <input
            id="partnerName"
            type="text"
            placeholder="Their lovely name..."
            value={partnerName}
            onChange={(e) => {
              setPartnerName(e.target.value);
              setSaved(false);
            }}
            maxLength={40}
            required
          />

          <label htmlFor="personalNote">
            A little personal note <span>(optional)</span>
          </label>

          <textarea
            id="personalNote"
            placeholder="Write something only they would understand..."
            value={personalNote}
            onChange={(e) => {
              setPersonalNote(e.target.value);
              setSaved(false);
            }}
            maxLength={180}
            rows={3}
          />

          <p className="character-count">
            {personalNote.length}/180 characters
          </p>

          <button type="submit" className="personalize-button">
            Save and continue →
          </button>

          {saved && (
            <p className="saved-message">
              ♡ Your details have been saved for this session.
            </p>
          )}
        </form>

        <div className="personalize-footer">
          MADE WITH LOVE · SEALED WITH CARE
        </div>

      </div>
    </main>
  );
}
