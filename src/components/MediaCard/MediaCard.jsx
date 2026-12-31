import { Music2, Plus } from "lucide-react";
import { formatDuration } from "../../utils/formatDuration";
import styles from "./MediaCard.module.css";

function MediaCard({
  item,
  subtitle,
  number,
  duration,
  onOpen,
  onAdd,
  action,
  fallbackImage,
}) {
  const Content = onOpen ? "button" : "div";
  const image = item.image || fallbackImage;

  return (
    <div className={styles.card}>
      {number != null && <span className={styles.number}>{number}</span>}

      <Content
        className={`${styles.content} ${onOpen ? styles.clickable : ""}`}
        {...(onOpen ? { type: "button", onClick: onOpen } : {})}
      >
        {image ? (
          <img className={styles.image} src={image} alt="" />
        ) : (
          <div className={styles.imageFallback}>
            <Music2 size={20} />
          </div>
        )}

        <div className={styles.details}>
          <h3 className={styles.title}>{item.name}</h3>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </Content>

      {duration != null && (
        <span className={styles.duration}>{formatDuration(duration)}</span>
      )}

      {action ??
        (onAdd && (
          <button
            type="button"
            className={styles.addButton}
            onClick={() => onAdd(item)}
            aria-label={`Add ${item.name} to playlist`}
          >
            <Plus size={18} />
          </button>
        ))}
    </div>
  );
}

export default MediaCard;
