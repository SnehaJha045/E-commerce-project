import styles from "./Staff.module.css";

const staffMembers = [1, 2, 3, 4];

export default function StaffPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Staff and roles</h1>
          <p className={styles.subtitle}>Control who can access what</p>
        </div>

        <button className={styles.inviteButton} type="button">
          Invite staff
        </button>
      </header>

      <div className={styles.content}>
        <section className={styles.tableCard} aria-label="Staff members">
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Role</th>
                  <th scope="col">Last active</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {staffMembers.map((member) => (
                  <tr key={member}>
                    <td>[Name]</td>
                    <td>[Role]</td>
                    <td>[Last active]</td>
                    <td>
                      <button className={styles.accessButton} type="button">
                        Edit access
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.inviteCard}>
          <h2 className={styles.inviteTitle}>Invite staff</h2>

          <label className={styles.field}>
            <span>Name</span>
            <input name="name" />
          </label>

          <label className={styles.field}>
            <span>Email</span>
            <input name="email" type="email" />
          </label>

          <label className={styles.field}>
            <span>Role</span>
            <input name="role" />
          </label>
        </section>
      </div>
    </div>
  );
}
