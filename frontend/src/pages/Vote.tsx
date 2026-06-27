import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/vote.css";

// ✅ Logos
import sanskrithiLogo from "../assets/sanskrithi.png";
import nexusLogo from "../assets/innovative-nexus.png";

export default function Vote() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    api
      .get("/rating/teams")
      .then(res => setTeams(res.data))
      .catch(() => alert("Failed to load teams"));
  }, []);

  const rate = async (teamId, rating) => {
    try {
      await api.post("/rating/rate", { teamId, rating });
      alert("Rating saved");
    } catch (err) {
      alert(err.response?.data?.msg || "Error while rating");
    }
  };

  return (
    <div className="vote-page">

      {/* 🔷 HEADER */}
      <div className="vote-header">
        <div className="vote-logos">
          <img src={sanskrithiLogo} alt="Sanskrithi School of Engineering" />
          <img src={nexusLogo} alt="Innovative Nexus CSE Club" />
        </div>

        <div className="vote-title">OOPS IRL</div>
        <div className="vote-subtitle">Don’t code it . Live it .</div>
        <div className="vote-subtitle">Round - 3</div>
      </div>

      {/* 🔷 TEAM LIST */}
      {teams.length === 0 && (
        <div className="no-teams">No teams available</div>
      )}

      <div className="team-list">
        {teams.map(t => (
          <div key={t._id} className="team-card">
            <div className="team-name">{t.name}</div>
            <div className="team-members">
              {t.members.join(", ")}
            </div>

            <div className="rating-buttons">
              {[1, 2, 3, 4, 5].map(r => (
                <button
                  key={r}
                  onClick={() => rate(t._id, r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
