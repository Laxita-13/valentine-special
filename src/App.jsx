import { useState } from "react";
import confetti from "canvas-confetti";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [position, setPosition] = useState({ top: "50%", left: "55%" });

  const teaseMessages = [
    "Hey 😠",
    "Nice try 😏",
    "Nope 😌",
    "You’re stuck with me 💘",
    "That’s not an option 😂",
    "Try again cutie 💕",
  ];

  const moveNoButton = () => {
    setNoCount(noCount + 1);

    setPosition({
      top: Math.random() * 80 + "%",
      left: Math.random() * 80 + "%",
    });
  };

  const fireConfetti = () => {
    confetti({
      particleCount: 250,
      spread: 100,
      origin: { y: 0.6 },
    });
  };

  const handleYes = () => {
    setAccepted(true);
    fireConfetti();
  };

  if (accepted) {
    return (
      <div className="container sparkle-bg">
        <h1 className="yay pop">YAYYYYY!!! 💖🥰</h1>
        <p className="message fade-in">
          I knew you’d say yes 😍 <br />
          Happy Valentine’s Day ❤️
        </p>
        <div className="hearts burst">💘 💕 💖 💗 💞</div>
      </div>
    );
  }

  return (
    <div className="container sparkle-bg">
      <h1 className="pop">Will you be my Valentine? 💘</h1>

      <div className="buttons">
        <button className="yes bounce" onClick={handleYes}>
          Yes 💖
        </button>

        <button
          className="no"
          onMouseEnter={moveNoButton}
          style={{ top: position.top, left: position.left }}
        >
          No 💔
        </button>
      </div>

      {noCount > 0 && (
        <p className="tease">
          {teaseMessages[noCount % teaseMessages.length]}
        </p>
      )}
    </div>
  );
}

export default App;
