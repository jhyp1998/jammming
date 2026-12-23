import { Plus, EllipsisVertical } from "lucide-react";
import styles from "./SearchResults.module.css";

function SearchResults() {
  return (
    <section>
      <div className={styles["title-container"]}>
        <h2>Results</h2>
        <p className={styles.results}>12 results</p>
      </div>
      <div className={styles["list-container"]}>
        {/* Placeholder 1 - Song */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Song</p>
          </div>
          <button className={`${styles.button} ${styles["plus-btn"]}`}>
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 2 - album */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Album (12)</p>
          </div>
          <button className={`${styles.button} ${styles["dot-btn"]}`}>
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 1 - Song */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Song</p>
          </div>
          <button className={`${styles.button} ${styles["plus-btn"]}`}>
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 2 - album */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Album (12)</p>
          </div>
          <button className={`${styles.button} ${styles["dot-btn"]}`}>
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 1 - Song */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Song</p>
          </div>
          <button className={`${styles.button} ${styles["plus-btn"]}`}>
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 2 - album */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Album (12)</p>
          </div>
          <button className={`${styles.button} ${styles["dot-btn"]}`}>
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 1 - Song */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Song</p>
          </div>
          <button className={`${styles.button} ${styles["plus-btn"]}`}>
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 2 - album */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Album (12)</p>
          </div>
          <button className={`${styles.button} ${styles["dot-btn"]}`}>
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 1 - Song */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Song</p>
          </div>
          <button className={`${styles.button} ${styles["plus-btn"]}`}>
            <Plus className={styles["plus-icon"]} size={18} />
          </button>
        </div>
        {/* Placeholder 2 - album */}
        <div className={styles.container}>
          <img
            className={styles.image}
            src="https://placehold.co/300x300"
            alt=""
          />
          <div className={styles.details}>
            <h3 className={styles.title}>Gojo's Theme</h3>
            <p className={styles.author}>Kaito Sano • Album (12)</p>
          </div>
          <button className={`${styles.button} ${styles["dot-btn"]}`}>
            <EllipsisVertical className={styles["dot-icon"]} size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default SearchResults;
