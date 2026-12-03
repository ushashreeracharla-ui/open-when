
"use client";

import { useRouter } from "next/navigation";

const emotions = [
    {
        id: "miss-you",
        title: "When You Miss Me",
        description: "For the moments when distance feels a little too much.",
        symbol: "♡",
    },
    {
        id: "feeling-low",
        title: "When You're Feeling Low",
        description: "A little comfort for your difficult days.",
        symbol: "❀",
    },
    {
        id: "need-love",
        title: "When You Need Love",
        description: "Reminders of how deeply you are loved.",
        symbol: "♥",
    },
    {
        id: "upset",
        title: "When We're Upset",
        description: "For understanding, forgiveness and making peace.",
        symbol: "🕊",
    },
    {
        id: "happy",
        title: "When You're Happy",
        description: "Celebrate every beautiful moment together.",
        symbol: "✦",
    },
    {
        id: "reminder",
        title: "When You Need a Reminder",
        description: "Little reminders of why we chose each other.",
        symbol: "❧",
    },
    {
        id: "insecure",
        title: "When You Feel Insecure",
        description: "For reassurance, trust and a little extra love.",
        symbol: "♡",
    },
    {
        id: "romance",
        title: "When You Want Romance",
        description: "A little flirting, sweetness and magic.",
        symbol: "❦",
    },
    {
        id: "future",
        title: "When You Think About Our Future",
        description: "Our dreams, promises and beautiful plans.",
        symbol: "✧",
    },
    {
        id: "just-because",
        title: "Just Because I Love You",
        description: "A surprise letter, simply because you exist.",
        symbol: "♥",
    },
];

export default function EmotionsPage() {
    const router = useRouter();

    function chooseEmotion(emotion: typeof emotions[number]) {
        sessionStorage.setItem(
            "selectedEmotion",
            JSON.stringify(emotion)
        );

        router.push("/envelopes");
    }

    return (
        <main className="emotions-page">
            <div className="emotions-container">

                <a href="/personalize" className="emotion-back">
                    ← Back to personalization
                </a>

                <div className="emotion-crown">♛</div>

                <p className="emotion-eyebrow">
                    A COLLECTION OF FEELINGS
                </p>

                <h1>
                    What does your heart <em>need today?</em>
                </h1>

                <p className="emotion-intro">
                    Every feeling deserves its own letter.
                    Choose a moment and discover the words waiting for you.
                </p>

                <div className="emotion-ornament">✦ ❧ ✦</div>

                <div className="emotion-grid">
                    {emotions.map((emotion, index) => (
                        <button
                            key={emotion.id}
                            className="emotion-card"
                            onClick={() => chooseEmotion(emotion)}
                        >
                            <span className="emotion-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="emotion-symbol">
                                {emotion.symbol}
                            </span>

                            <span className="emotion-title">
                                {emotion.title}
                            </span>

                            <span className="emotion-description">
                                {emotion.description}
                            </span>

                            <span className="emotion-explore">
                                EXPLORE LETTERS →
                            </span>
                        </button>
                    ))}
                </div>

                <p className="emotion-footer">
                    TEN FEELINGS · ONE COLLECTION · ENDLESS LOVE
                </p>

            </div>
        </main>
    );
}
