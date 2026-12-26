import { Mail, Phone } from "lucide-react";

export default function Contact({ person }) {
  return (
    <p className="contact">
      <a href={`mailto:${person.email}`}>
        <Mail size={16} aria-hidden="true" /> {person.email}
      </a>
      <a href={`tel:${person.phone}`}>
        <Phone size={16} aria-hidden="true" /> {person.phone}
      </a>
    </p>
  );
}
