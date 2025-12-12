import { NavLink } from "react-router-dom";

export default function Header() {
  const PRIMARY_COLOR = "#007bff"; // Deep Blue for branding
  const NAV_TEXT_COLOR = "#333"; // Dark Grey for normal links
  const NAV_HOVER_COLOR = PRIMARY_COLOR; // Blue for hover/active

  // Base style for all NavLinks
  const navLinkBaseStyle = {
    textDecoration: "none",
    color: NAV_TEXT_COLOR,
    padding: "4px 8px", // Gives a clickable area
    borderRadius: "4px",
    transition: "color 0.2s, background-color 0.2s",
  };

  // Style for the active NavLink
  const activeStyle = {
    ...navLinkBaseStyle, // Inherit base properties
    fontWeight: "600",
    color: PRIMARY_COLOR,
    // Using a subtle border or background change is generally better than underline
    // Here we use a subtle background and strong text color
    backgroundColor: "rgba(0, 123, 255, 0.1)", 
  };
  
  // Style for the container and logo/brand
  const headerContainerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 40px", // Increased padding for a spacious, premium feel
    borderBottom: "1px solid #e0e0e0", // Lighter, cleaner separator line
    backgroundColor: "white", // Clean white background
    boxShadow: "0 1px 5px rgba(0, 0, 0, 0.05)", // Subtle shadow for depth
  };

  const brandLogoStyle = {
    width: 36,
    height: 36,
    borderRadius: "4px", // Slightly less rounded corners
    background: PRIMARY_COLOR,
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "1.2em",
  };

  const brandTextStyle = {
    margin: 0,
    fontSize: "1.2em",
    fontWeight: "600",
    color: "#222",
  };

  return (
    <header style={headerContainerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={brandLogoStyle}>ES</div>
        <h1 style={brandTextStyle}>ElectroShop Dashboard</h1>
      </div>

      <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {/* Helper function to return the style based on active state */}
        <NavLink 
          to="/" 
          style={({ isActive }) => (isActive ? activeStyle : navLinkBaseStyle)}
        >
          Accueil
        </NavLink>
        <NavLink 
          to="/dashboard" 
          style={({ isActive }) => (isActive ? activeStyle : navLinkBaseStyle)}
        >
          Dashboard
        </NavLink>
        <NavLink 
          to="/ventes" 
          style={({ isActive }) => (isActive ? activeStyle : navLinkBaseStyle)}
        >
          Ventes
        </NavLink>
        <NavLink 
          to="/ventes/ajouter" 
          style={({ isActive }) => (isActive ? activeStyle : navLinkBaseStyle)}
        >
          Ajouter
        </NavLink>
      </nav>
    </header>
  );
}