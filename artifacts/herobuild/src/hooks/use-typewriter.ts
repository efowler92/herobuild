import { useState, useEffect, useRef } from "react";

export function useTypewriter(text: string, speed = 28) {
  const [displayed, setDisplayed] = useState("");
  const prevText = useRef<string>("");

  useEffect(() => {
    if (text === prevText.current) return;
    prevText.current = text;
    setDisplayed("");

    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return displayed;
}
