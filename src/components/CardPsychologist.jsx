import { MapPin, Video } from "lucide-react";
import { attendanceTypes } from "../utils/labels";
import Button from "./Button";

export default function CardPsychologist({ psychologist, onSchedule }) {
  const { user, specialty, crp, attendanceType } = psychologist;

  return (
    <article className="card">
      <h2>{user.name}</h2>
      <p className="card__lead">{specialty}</p>
      <ul className="card__facts">
        <li>
          <MapPin size={16} aria-hidden="true" /> {user.city}
        </li>
        <li>
          <Video size={16} aria-hidden="true" /> {attendanceTypes[attendanceType]}
        </li>
      </ul>
      <p className="card__meta">CRP {crp}</p>

      <Button onClick={onSchedule} aria-label={`Agendar consulta com ${user.name}`}>
        Agendar consulta
      </Button>
    </article>
  );
}
