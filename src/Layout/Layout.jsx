import styles from "./Layout.module.css"


function Layout({children}) {
  return (
    <>
    <header className={styles.header}>
      <div>
        <img src="./calendar.svg" alt="calendar" />
        <h4>Validation Form</h4>
      </div>
    </header>
    {children}
    <footer className={styles.footer}>Developed By Milad Akbari </footer>
    </>
  )
}

export default Layout