// REFERENCE ONLY — do not copy for your own submission.
// Player detail by id: useParams reads the segment and the effect depends on
// [id], so moving from /squad/1 to /squad/2 requests the new player.

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { errorMessage, getPlayer } from "../api.js";

export default function PlayerDetail() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlayer() {
      setLoading(true);
      setError("");
      try {
        setPlayer(await getPlayer(id));
      } catch (err) {
        setError(errorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    loadPlayer();
  }, [id]);

  return (
    <main>
      <section id="player">
        {loading && <p className="status">Loading player…</p>}
        {error && <p className="status error">Unable to load player: {error}</p>}
        {!loading && !error && player && (
          <article className="card">
            <h2>#{player.number} {player.name}</h2>
            <p>Position: <strong>{player.position}</strong></p>
          </article>
        )}
        <p>
          <Link to={`/squad/${Number(id) - 1}`}>Previous player</Link>
          {" · "}
          <Link to={`/squad/${Number(id) + 1}`}>Next player</Link>
          {" · "}
          <Link to="/squad">Back to the squad</Link>
        </p>
      </section>
    </main>
  );
}
