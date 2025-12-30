import { useState } from "react";
import ChatbotButton from "./ChatbotButton";
import ChatbotWindow from "./ChatbotWindow";
import "./Chatbot.css";


export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatbotWindow />}
      <ChatbotButton isOpen={open} toggle={() => setOpen(!open)} />
    </>
  );
}
