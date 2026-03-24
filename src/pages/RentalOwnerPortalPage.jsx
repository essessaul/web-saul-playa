import React from "react";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import { Card } from "../components/common/ui";
import { useAuth } from "../context/AuthContext";

export default function RentalOwnerPortalPage() {
  const { profile } = useAuth();

  return (
    <ProtectedRoute>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div className="muted" style={{ letterSpacing: ".16em", textTransform: "uppercase", fontWeight: 800, fontSize: 13 }}>
              RENTAL OWNER
            </div>
            <h1 className="page-title" style={{ marginBottom: ".5rem" }}>OWNER PORTAL</h1>
            <div className="divider" />
          </div>

          <div className="admin-stat-grid">
            <Card style={{ padding: "1rem" }}>
              <div className="admin-stat-card">
                <div className="muted admin-kicker">WELCOME</div>
                <div className="admin-stat-value" style={{ fontSize: "1.25rem" }}>{profile?.display_name || "OWNER"}</div>
              </div>
            </Card>
            <Card style={{ padding: "1rem" }}>
              <div className="admin-stat-card">
                <div className="muted admin-kicker">RENTAL ACCESS</div>
                <div className="admin-stat-value">ACTIVE</div>
              </div>
            </Card>
          </div>

          <Card style={{ padding: "1rem", marginTop: "1rem" }}>
            <div className="admin-kicker">IMPORTANT</div>
            <p className="muted" style={{ lineHeight: 1.8, marginTop: ".75rem" }}>
              This portal is for rental owners only. Real estate sale listings are managed internally by the website team.
            </p>
          </Card>
        </div>
      </section>
    </ProtectedRoute>
  );
}
