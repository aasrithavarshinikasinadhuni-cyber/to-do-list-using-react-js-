function Button({
  text,
  onClick,
  icon,
  backgroundColor,
  color,
  title,
  className,
  type = "button",
  width = "fit-content",
  height = "40px",
  padding = "16px",
  marginRight
}) {
  return (
    <button
      title={title}
      className={className}
      type={type}
      onClick={onClick}
      style={{
        width,
        height,
        backgroundColor,
        color,
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        fontSize: "15px",
        fontWeight: "600",
        padding,
        marginRight
      }}
    >
      {icon}
      {text}
    </button>
  );
}

export default Button;