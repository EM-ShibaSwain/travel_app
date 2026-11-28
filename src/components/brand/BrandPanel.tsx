import { TripAnimation } from "./TripAnimation";
import styles from "./BrandPanel.module.css";

const modules = ["Bookings", "Trips", "Fleet", "Drivers", "Invoices", "Settlements", "Fuel"];

/** Dark marketing panel beside the sign-in form (desktop only). */
export function BrandPanel() {
  return (
    <aside className={styles.panel} aria-label="About Roadbook">
      <TripAnimation />

      <div className={styles.copy}>
        <h2 className={styles.title}>Run your entire agency from one calm workspace.</h2>
        <p className={styles.lead}>Bookings, trips, fleet, invoices and settlements — arranged the way your agency works.</p>
        <ul className={styles.chips}>
          {modules.map((m) => (
            <li key={m} className={styles.chip}>
              {m}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
