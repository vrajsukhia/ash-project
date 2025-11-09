import { NavLink } from 'react-router-dom';

function NotFound() {
  return (
    <section className="card not-found">
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <NavLink className="btn-primary" to="/">
        Go to Home
      </NavLink>
    </section>
  );
}

export default NotFound;
