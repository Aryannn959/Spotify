import "./Sidebar.css";
import { FaHome, FaSearch, FaBook } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      {/* Logo */}
      <img src="/logo.webp" alt="Spotify Logo" className="sidebar-logo" />

      {/* Home */}
      <div className="sidebar-option active">
        <FaHome size={22} />
        <span>Home</span>
      </div>

      {/* Search */}
      <div className="sidebar-option">
        <FaSearch size={22} />
        <span>Search</span>
      </div>

      {/* Library */}
      <div className="sidebar-option">
        <FaBook size={22} />
        <span>Your Library</span>
      </div>
    </div>
  );
}

export default Sidebar;
