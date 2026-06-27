import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/admin.css";

export default function AdminDashboard() {
  const [teams, setTeams] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const teamRes = await api.get("/admin/teams");
    const ratingRes = await api.get("/admin/ratings");
    setTeams(teamRes.data);
    setRatings(ratingRes.data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleVisibility = async (id, current) => {
    await api.put(`/admin/team/${id}/visibility`, { isVisible: !current });
    loadData();
  };

  const stopVoting = async (id) => {
    await api.put(`/admin/team/${id}/stop`);
    loadData();
  };

  const getRating = (teamId) => {
    const r = ratings.find(r => r.teamId === teamId);
    return r ? `${r.avgRating} / 5` : "No ratings";
  };

  return (
    <div className="admin-page">
      <h2 className="admin-title">Admin Panel</h2>

      <div className="team-grid">
        {loading &&
          [1, 2, 3].map(i => <div key={i} className="skeleton" />)}

        {!loading &&
          teams.map(team => (
            <div key={team._id} className="team-card">
              <div className="team-name">{team.name}</div>
              <div className="team-members">
                {team.members.join(", ")}
              </div>

              <div className="status">
                Visible:{" "}
                <span
                  className={
                    team.isVisible ? "visible-yes" : "visible-no"
                  }
                >
                  {team.isVisible ? "Yes" : "No"}
                </span>
              </div>

              <div className="status">
                Rating:{" "}
                <span
                  className={
                    team.ratingOpen ? "rating-open" : "rating-stopped"
                  }
                >
                  {team.ratingOpen ? "Open" : "Stopped"}
                </span>
              </div>

              <div className="avg-rating">
                {/* Avg Rating: */}
                Avg Rating: {getRating(team._id)}
              </div>

              <div className="button-group">
                <button
                  className={`btn ${
                    team.isVisible ? "btn-hide" : "btn-show"
                  }`}
                  onClick={() =>
                    toggleVisibility(team._id, team.isVisible)
                  }
                >
                  {team.isVisible ? "Hide" : "Show"}
                </button>

                {team.ratingOpen && (
                  <button
                    className="btn btn-stop"
                    onClick={() => stopVoting(team._id)}
                  >
                    Stop
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
