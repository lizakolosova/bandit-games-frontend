import { MessageCircle, X } from "lucide-react";

interface Props {
  isOpen: boolean;
  toggle: () => void;
}

export default function ChatbotButton({ isOpen, toggle }: Props) {
  return (
    <button className="chatbot-fab" onClick={toggle}>
      {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
    </button>
  );
}
