// REFERENCE ONLY — do not copy for your own submission.
// Fetches and groups Riverside FC squad data into Block I position sections.

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getSquad } from "./api.js";

const GROUPS = [
  ["Goalkeeper", "Goalkeepers", "goalkeepers"],
  ["Defender", "Defenders", "defenders"],
  ["Midfielder", "Midfielders", "midfielders"],
  ["Forward", "Forwards", "forwards"],
];

export default function SquadByPosition() {
  const [squad, setSquad] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSquad() {
      setLoading(true);
      setError("");
      try {
        setSquad(await getSquad());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadSquad();
  }, []);

  if (loading) return <p className="status">Loading squad…</p>;
  if (error) return <p className="status error">Unable to load squad: {error}</p>;

  return (
    <>
      {GROUPS.map(([position, heading, id]) => {
        const players = squad.filter((player) => player.position === position);

        return (
          <section id={id} key={position}>
            <h2>{heading}</h2>
            <ul className="squad-grid">
              {players.map((player) => (
                <li className="player-card" key={player.id}>
                  <Link to={`/squad/${player.id}`}>
                    <span className="num">{player.number}</span>
                    {player.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
