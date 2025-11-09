import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

function ApplicationList({ applications }) {
  if (!applications.length) {
    return (
      <p className="rounded-xl bg-slate-50/80 p-6 text-center text-sm text-slate-600">
        No applications found. Start a new application to get started.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            <th>Reference ID</th>
            <th>Applicant</th>
            <th>Type</th>
            <th>Center</th>
            <th>Status</th>
            <th>Progress</th>
            <th>Track</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <td className="font-mono text-xs font-semibold text-brand-700">{application.id}</td>
              <td className="font-medium text-slate-900">{application.applicant}</td>
              <td>{application.type}</td>
              <td>{application.center}</td>
              <td>
                <span className="pill bg-brand-100 text-brand-700">{application.status}</span>
              </td>
              <td>
                <div className="relative h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-600 to-sky-400 transition-all"
                    style={{ width: `${Math.round(application.progress * 100)}%` }}
                  />
                </div>
              </td>
              <td>
                <NavLink
                  to={`/track?ref=${application.id}`}
                  className="text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                >
                  View
                </NavLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

ApplicationList.propTypes = {
  applications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      applicant: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      center: PropTypes.string,
      status: PropTypes.string.isRequired,
      progress: PropTypes.number,
    }),
  ).isRequired,
};

export default ApplicationList;
