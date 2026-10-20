import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  FaEdit,
  FaTrash
} from "react-icons/fa";

import Button from "../atom/Button";

import { toast } from "react-toastify";

import "../styles/quotes.css";

function QuotesPage() {
  const [quotes, setQuotes] =
    useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://dummyjson.com/quotes"
    )
      .then((response) =>
        response.json()
      )
      .then((data) => {
        setQuotes(data.quotes);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const addQuote = () => {
    const newQuote = {
      id: Date.now(),
      quote:
        "Learning React is fun!",
      author: "Aasritha"
    };

    setQuotes(
      (previousQuotes) => [
        ...previousQuotes,
        newQuote
      ]
    );

    toast.success(
      "Quote added successfully"
    );
  };

  const updateQuote = (id) => {
    setQuotes(
      (previousQuotes) =>
        previousQuotes.map(
          (quote) =>
            quote.id === id
              ? {
                  ...quote,
                  quote:
                    "This quote has been updated!"
                }
              : quote
        )
    );
  };

  const deleteQuote = (id) => {
    setQuotes(
      (previousQuotes) =>
        previousQuotes.filter(
          (quote) =>
            quote.id !== id
        )
    );

    toast.success(
      "Quote deleted successfully"
    );
  };

  return (
    <div className="quotes-container">
      <div className="quotes">
        <Button
          text="Back"
          onClick={() =>
            navigate("/")
          }
          backgroundColor="blue"
          color="white"
        />

        <h1>Quotes</h1>

        <Button
          text="Add Quote"
          onClick={addQuote}
          backgroundColor="green"
          color="white"
        />
      </div>

      {quotes.map((quote) => (
        <div
          key={quote.id}
          className="quote-card"
        >
          <p>
            "{quote.quote}"
          </p>

          <h4>
            - {quote.author}
          </h4>

          <div className="buttons">
            <Button
              icon={<FaEdit />}
              onClick={() =>
                updateQuote(
                  quote.id
                )
              }
            />

            <Button
              icon={<FaTrash />}
              onClick={() =>
                deleteQuote(
                  quote.id
                )
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuotesPage;