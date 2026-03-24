import React, { useState } from "react";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import { Card } from "../components/common/ui";
import PropertyManager from "../components/admin/PropertyManager";
import BookingManager from "../components/admin/BookingManager";
import WorkflowManager from "../components/admin/WorkflowManager";

function Overview() {
  return (
    <div className="grid" style={{ gap: "1rem" }}>
      <div className="admin-stat-grid">
        {[
          ["ADMIN ACCESS", "OK"],
          ["RENTAL CRUD", "READY"],
          ["SALE CRUD", "READY"],
          ["WORKFLOWS", "READY"],
        ].map(([label, value]) => (
          <Card key={label} style={{ padding: "1rem" }}>
            <div className="admin-stat-card">
              <div className="muted admin-kicker">{label}</div>
              <div className="admin-stat-value">{value}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="two-col">
        <Card style={{ padding: "1rem" }}>
          <div className="admin-kicker">WEB ADMIN</div>
          <h3 style={{ margin: ".35rem 0 0" }}>Internal website control</h3>
          <p className="muted" style={{ lineHeight: 1.8, marginTop: ".85rem" }}>
            Manage vacation rentals, sale listings, bookings, and workflows.
          </p>
        </Card>
        <Card style={{ padding: "1rem" }}>
          <div className="admin-kicker">OWNER RULE</div>
          <h3 style={{ margin: ".35rem 0 0" }}>Rental owners use owner portal</h3>
          <p className="muted" style={{ lineHeight: 1.8, marginTop: ".85rem" }}>
            Rental owners access the owner portal. Sale listings remain managed by the internal team.
          </p>
        </Card>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState("overview");

  return (
    <ProtectedRoute requireAdmin>
      <section className="section">
        <div className="container">
          <div className="admin-shell">
            <aside className="admin-sidebar">
              <div className="admin-brand-card">
                <div className="admin-kicker">WEB ADMIN</div>
                <h2 style={{ margin: ".35rem 0 0" }}>ADMIN SECTION</h2>
                <p className="muted" style={{ lineHeight: 1.7, marginTop: ".85rem" }}>
                  Internal operations dashboard.
                </p>
              </div>

              <div className="admin-tab-list">
                <button type="button" className={`admin-tab-button ${tab === "overview" ? "active" : ""}`} onClick={() => setTab("overview")}>OVERVIEW</button>
                <button type="button" className={`admin-tab-button ${tab === "rentals" ? "active" : ""}`} onClick={() => setTab("rentals")}>RENTALS</button>
                <button type="button" className={`admin-tab-button ${tab === "sales" ? "active" : ""}`} onClick={() => setTab("sales")}>SALE LISTINGS</button>
                <button type="button" className={`admin-tab-button ${tab === "bookings" ? "active" : ""}`} onClick={() => setTab("bookings")}>BOOKINGS</button>
                <button type="button" className={`admin-tab-button ${tab === "workflows" ? "active" : ""}`} onClick={() => setTab("workflows")}>WORKFLOWS</button>
              </div>
            </aside>

            <div className="admin-content">
              <div className="admin-page-header">
                <div>
                  <div className="admin-kicker">PROTECTED ADMIN</div>
                  <h1 style={{ margin: ".4rem 0 0" }}>LIVE ADMIN PANEL</h1>
                </div>
              </div>

              {tab === "overview" ? <Overview /> : null}
              {tab === "rentals" ? <PropertyManager listingType="rental" title="Rental inventory CRUD" /> : null}
              {tab === "sales" ? <PropertyManager listingType="sale" title="Sale listings CRUD" /> : null}
              {tab === "bookings" ? <BookingManager /> : null}
              {tab === "workflows" ? <WorkflowManager /> : null}
            </div>
          </div>
        </div>
      </section>
    </ProtectedRoute>
  );
}
