// Shows the Google profile photo when there is one, otherwise the user's initial.
function Avatar({ user, size = 36 }) {
  const style = { width: size, height: size, fontSize: size * 0.42 };

  if (user?.picture) {
    return (
      <img
        src={user.picture}
        alt=""
        className="avatar"
        style={style}
        referrerPolicy="no-referrer"
      />
    );
  }

  const initial = (user?.name || user?.email || "?").trim().charAt(0).toUpperCase();

  return (
    <span className="avatar avatar-initial" style={style}>
      {initial}
    </span>
  );
}

export default Avatar;
