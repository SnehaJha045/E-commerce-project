import Link from "next/link";

import styles from "./Sidebar.module.css";
import { navigation } from "@/src/constants/navigation";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Admin navigation">
      <nav className={styles.navigation}>
        {navigation.map((group) => (
          <section key={group.title} className={styles.navGroup}>
            {group.href ? (
              <Link href={group.href} className={styles.dashboardLink}>
                {group.title}
              </Link>
            ) : (
              <h2 className={styles.groupTitle}>{group.title}</h2>
            )}

            {group.items.length > 0 && (
              <ul className={styles.navList}>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.navLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </nav>
    </aside>
  );
}
