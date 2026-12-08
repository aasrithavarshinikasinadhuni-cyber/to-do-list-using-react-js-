import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/quotes.css";

const FALLBACK_QUOTE = {
  quote: "The secret of getting ahead is getting started.",
  author: "Mark Twain"
};

const SHOW_AFTER_LOAD_MS = 3500;

function QuoteSplash() {
  const [quote, setQuote] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let timer;
    let cancelled = false;

    fetch("https://dummyjson.com/quotes/random")
      .then((response) => response.json())
      .catch(() => FALLBACK_QUOTE)
      .then((data) => {
        if (cancelled) return;
        setQuote(data && data.quote ? data : FALLBACK_QUOTE);
        timer = setTimeout(
          () => navigate("/", { replace: true }),
          SHOW_AFTER_LOAD_MS
        );
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <main className="quote-splash">
      <div className="quote-card quote-splash-card">
        {quote ? (
          <>
            <p>"{quote.quote}"</p>
            <h4>- {quote.author}</h4>
          </>
        ) : (
          <p className="quote-loading">Loading quote...</p>
        )}

        <button
          type="button"
          className="quote-skip"
          onClick={() => navigate("/", { replace: true })}
        >
          Continue to to-do list
        </button>
      </div>
    </main>
  );
}

export default QuoteSplash;
