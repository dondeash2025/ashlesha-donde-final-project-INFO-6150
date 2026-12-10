
function AdoptionSummary({ application }) {
  if (!application) {
    return null;
  }

  return (
    <section className="application-summary">
      <h2>Submitted Application</h2>

      <p className="application-success" role="status">
        Your demonstration application for{' '}
        {application.petName} has been recorded successfully.
      </p>

      <p>
        Review your submitted information below.
      </p>

      <dl className="application-details">
        <div className="summary-row">
          <dt>Full name</dt>
          <dd>{application.fullName}</dd>
        </div>

        <div className="summary-row">
          <dt>Email address</dt>
          <dd>{application.email}</dd>
        </div>

        <div className="summary-row">
          <dt>Phone number</dt>
          <dd>{application.phone}</dd>
        </div>

        <div className="summary-row">
          <dt>Selected companion</dt>
          <dd>{application.petName}</dd>
        </div>

        <div className="summary-row">
          <dt>Housing type</dt>
          <dd>{application.housing}</dd>
        </div>

        <div className="summary-row">
          <dt>Pet ownership experience</dt>
          <dd>{application.experience}</dd>
        </div>

        <div className="summary-row">
          <dt>Reason for adoption</dt>
          <dd>{application.reason}</dd>
        </div>
      </dl>

      <p className="application-note">
        This information is stored temporarily in the
        application and will be cleared when you reload
        the website. No information has been sent to
        an adoption agency.
      </p>
    </section>
  );
}

export default AdoptionSummary;
