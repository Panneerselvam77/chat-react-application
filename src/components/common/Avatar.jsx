export default function Avatar({ src, alt, size = 32 }) {
  return (
    <img
      src={src || "https://i.pravatar.cc/150"}
      alt={alt ? `${alt}'s avatar` : "User avatar"}
      className="avatar"
      style={{ width: size, height: size, borderRadius: "50%" }}
    />
  );
}
