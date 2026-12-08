import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowLeft, FaSignOutAlt } from "react-icons/fa";
import Button from "../atom/Button";
import Avatar from "../atom/Avatar";
import { AuthContext } from "../context/AuthContextValue";
import { TodoContext } from "../context/TodoContextValue";
import "../styles/profile.css";

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const { todos, history } = useContext(TodoContext);
  const navigate = useNavigate();

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="profile-page">
      <section className="profile-card">
        <Button
          icon={<FaArrowLeft />}
          text="Back"
          onClick={() => navigate("/")}
          className="profile-back"
          height="36px"
        />

        <div className="profile-identity">
          <Avatar user={user} size={88} />
          <h1>{user?.name}</h1>
          <p>{user?.email}</p>
          <span className="profile-provider">
            {user?.provider === "google" ? "Signed in with Google" : "Signed in with email"}
          </span>
        </div>

        <div className="profile-stats">
          <div>
            <strong>{todos.length}</strong>
            <span>Tasks</span>
          </div>
          <div>
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
          <div>
            <strong>{history.length}</strong>
            <span>In history</span>
          </div>
        </div>

        <Button
          icon={<FaSignOutAlt />}
          text="Log out"
          className="profile-logout"
          onClick={() => {
            logout();
            navigate("/login");
            toast.success("Logged out successfully");
          }}
        />
      </section>
    </main>
  );
}

export default Profile;
