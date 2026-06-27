import React, { useState } from 'react';

const FeedbackCollector = () => {

  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(0);

  const handleFeedback = (type) => {

    setFeedback(type);

    setCount(count + 1);

  };

  return (
    <>
      <h1>Feedback Collector</h1>

      <button onClick={() => handleFeedback("Good")}>
        😊 Good
      </button>

      <button onClick={() => handleFeedback("Average")}>
        😐 Average
      </button>

      <button onClick={() => handleFeedback("Poor")}>
        😞 Poor
      </button>

      <hr />

      <h2>
        Selected Feedback : {feedback}
      </h2>

      <h2>
        Total Feedback Given : {count}
      </h2>

      {/* Conditional Rendering */}

      {
        feedback === "Good" &&
        <h3>
          Thank you for your positive feedback!
        </h3>
      }

      {
        feedback === "Average" &&
        <h3>
          We'll try to improve.
        </h3>
      }

      {
        feedback === "Poor" &&
        <h3>
          Sorry for the inconvenience.
        </h3>
      }

    </>
  );
};

export default FeedbackCollector;