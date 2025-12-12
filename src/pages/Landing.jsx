import { Link } from "react-router-dom";

export default function Landing() {
  const PRIMARY_COLOR = "#007bff"; // Deep Blue
  const ACCENT_COLOR = "#2ecc71"; // Fresh Green for CTA

  const containerStyle = {
    // Large padding for a prominent, central layout
    padding: "80px 40px", 
    minHeight: "calc(100vh - 70px)", // Adjust based on your header height
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#f9fbfd", // Very light, professional background
  };

  const titleStyle = {
    fontSize: "3em", // Large, welcoming title
    fontWeight: "700",
    color: "#2c3e50", // Very dark, professional text color
    marginBottom: "15px",
    letterSpacing: "-0.5px", // Subtle text adjustment
  };

  const subtitleStyle = {
    fontSize: "1.2em",
    color: "#7f8c8d", // Medium grey for descriptive text
    marginBottom: "30px", // Space before the CTA
    maxWidth: "600px",
  };

  const ctaButtonStyle = {
    padding: "12px 25px",
    backgroundColor: ACCENT_COLOR,
    color: "white",
    border: "none",
    borderRadius: "8px", // Slightly rounded button
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "1.1em",
    boxShadow: "0 4px 10px rgba(46, 204, 113, 0.4)", // Engaging shadow
    transition: "transform 0.2s, box-shadow 0.2s",
  };
  
  // Note: Using a regular anchor tag `<a>` is less common in React apps for internal links. 
  // It's generally better practice to use the `Link` or `NavLink` component from `react-router-dom`.
  // I've replaced your `<a>` tag with a `Link` component.
  
  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Bienvenue à ElectroShop Dashboard</h1>
      <p style={subtitleStyle}>Gérez vos ventes et consultez vos statistiques en temps réel.</p>
      
      <Link to="/dashboard" style={ctaButtonStyle}>
        Accéder au Dashboard
      </Link>
    </div>
  );
}