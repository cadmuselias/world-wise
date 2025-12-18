import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Button from "./Button";

function BackButton() {
  const navigate = useNavigate();

  useEffect(() => {
    function handleKeyPress(e) {
      if (e.key === "Backspace") {
        navigate(-1);
      }
    }

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [navigate]);

  return (
    <Button
      type="back"
      onClick={(e) => {
        e.preventDefault();
        navigate(-1);
      }}
    >
      &larr; Back
    </Button>
  );
}

export default BackButton;
