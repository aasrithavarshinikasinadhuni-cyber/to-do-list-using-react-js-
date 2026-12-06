import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { AuthContext } from "../context/AuthContextValue";
import Avatar from "../atom/Avatar";

function ProfileMenu() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleProfile = () => {
    setIsOpen(false);
    navigate("/profile");
  };

  const handleLogout = () => {
    setIsOpen(false);
    logout();
    navigate("/login");
    toast.success("Logged out successfully");
  };

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        type="button"
        className="profile-trigger"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Open profile menu"
        title={user?.name}
      >
        <Avatar user={user} />
      </button>

      {isOpen && (
        <div className="profile-dropdown" role="menu">
          <div className="profile-dropdown-header">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>

          <button type="button" role="menuitem" className="profile-option" onClick={handleProfile}>
            <FaUser />
            My profile
          </button>

          <button
            type="button"
            role="menuitem"
            className="profile-option logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
