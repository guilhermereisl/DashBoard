export default function Aside() {
  return (
    <aside className="aside">
      <nav className="nav">
        <h2>
          <i className="fas fa-fire"></i> Dashboard
        </h2>

        <ul className="menu">
          <li>
            <i className="fas fa-home"></i> Home
          </li>
          <li>
            <i className="fas fa-user"></i> Profile
          </li>
          <li>
            <i className="fas fa-envelope"></i> Messages
          </li>
          <li>
            <i className="fas fa-history"></i> History
          </li>
          <li>
            <i className="fas fa-tasks"></i> Tasks
          </li>
          <li>
            <i className="fas fa-users"></i> Communities
          </li>
        </ul>

        <ul className="social">
          <li>
            <i className="fas fa-cogs"></i> Settings
          </li>
          <li>
            <i className="fas fa-life-ring"></i> Support
          </li>
          <li>
            <i className="fas fa-lock"></i> Privacy
          </li>
        </ul>
      </nav>
    </aside>
  );
}
