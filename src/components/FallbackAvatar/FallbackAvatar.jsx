import styles from "./FallbackAvatar.module.css";

function FallbackAvatar({ userName }) {
  const colors = [
    "#6C5B9C", // Purple
    "#287C78", // Teal
    "#355F9B", // Blue
    "#AA5D56", // Coral
    "#955E87", // Pink
    "#94702F", // Amber
  ];

  const letterGroups = ["ABCDE", "FGHI", "JKLM", "NOPQ", "RSTU", "VWXYZ"];

  const initial = userName[0].toUpperCase();

  const colorIndex = letterGroups.findIndex((group) => group.includes(initial));

  const backgroundColor = colors[colorIndex] ?? colors[0];

  return (
    <div className={styles.avatar} style={{ backgroundColor }}>
      <p>{initial}</p>
    </div>
  );
}

export default FallbackAvatar;
