import { Music2 } from "lucide-react";
import styles from "./ConnectSpotify.module.css";

function ConnectSpotify({ description, onConnect }) {
  return (
    <section className={styles.connectState}>
      <div className={styles.connectIllustration}>
        <Music2 size={56} strokeWidth={1.75} />
      </div>

      <h2>Connect to Spotify</h2>

      <p>{description}</p>

      <button
        type="button"
        className={styles.connectButton}
        onClick={onConnect}
      >
        <img src="/assets/spotify.svg" alt="" />
        Connect with Spotify
      </button>
    </section>
  );
}

export default ConnectSpotify;
