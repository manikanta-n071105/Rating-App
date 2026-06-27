import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/history.css";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/rating/history")
      .then(res => setHistory(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="history-page">
      <h2 className="history-title">My Rating History</h2>

      <div className="history-list">
        {loading &&
          [1, 2, 3].map(i => <div key={i} className="skeleton" />)}

        {!loading && history.length === 0 && (
          <div className="empty-history">
            You haven’t rated any team yet.
          </div>
        )}

        {!loading &&
          history.map((h, i) => (
            <div key={i} className="history-card">
              <div className="team-name">{h.teamId?.name}</div>
              <div className="rating-value">{h.rating} / 5</div>
            </div>
          ))}
      </div>
    </div>
  );
}
