import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { session, profile } = useAuth();
  const role = profile?.role || session?.user?.user_metadata?.role || "guest";

  return (
    <header className="clean-header">
      <div className="container clean-header-inner">
        <div className="clean-nav-left">
          <Link to="/" className="clean-nav-link">HOME</Link>
          <Link to="/listings" className="clean-nav-link">VACATION RENTALS</Link>
          <Link to="/our-listings" className="clean-nav-link">OUR LISTINGS</Link>
        </div>

        <div className="clean-nav-right">
          {!session ? <Link to="/login" className="clean-nav-link">LOG IN / SIGN UP</Link> : null}
          {(role === "owner" || role === "admin") ? (
            <Link to="/owner-portal" className="clean-pill owner-pill">OWNER PORTAL</Link>
          ) : null}
          {session ? <Link to="/admin" className="clean-pill admin-pill">ADMIN</Link> : null}
        </div>
      </div>
    </header>
  );
}
