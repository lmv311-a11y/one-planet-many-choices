import { useState } from "react";

function MyForm() {
  const [feedback, setFeedback] = useState(null);
  const [feedbackIdea, setFeedbackIdea] = useState("");
  const [isSubmitted,setIsSubmitted] =useState(false)


  const handleChange = (event) => {
    setFeedback(event.target.value);
  };

  const feedbackChanges = (e) => {
    setFeedbackIdea(e.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="feedback-container">
      <form onSubmit={handleSubmit}>
        <h1 style={{ color: " rgb(221, 87, 131)" }}>
          One Planet, Many Choices!
        </h1>
        <h2>This is the end of our adventure!</h2>
        <h3 style={{ color: " rgb(221, 87, 131)" }}>
          {" "}
          Let me know what you think!
        </h3>
        <p style={{ color: "#202222" }}>
          Did you enjoy the story about pollution?{" "}
        </p>
        <label style={{ marginRight: "30px" }}>
          <input
            type="radio"
            name="enjoyStory"
            value="yes"
            checked={feedback === "yes"}
            onChange={handleChange}
            required
          />
          Yes!That was fun to read!
        </label>
        <label>
          <input
            type="radio"
            name="enjoyStory"
            value="no"
            checked={feedback === "no"}
            onChange={handleChange}
            required
          />
          Not really
        </label>

        <p style={{ color: "#202222" }}>
          What else can we do to help our planet?
        </p>
        <label htmlFor="feedback">
          <textarea
            className="textarea"
            name="feedback"
            id=""
            placeholder="Please type your idea"
            value={feedbackIdea}
            onChange={feedbackChanges}
            maxLength={200}
          />
        </label>
        <button className="submit-button" type="submit">
          
          submit
        </button>
        {isSubmitted &&( <p>Thank you for your feedback</p>)}
      </form>
    </div>
  );
}

export default MyForm;
