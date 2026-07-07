function RecentActivity() {
  return (
    <div className="card shadow mt-4">

      <div className="card-header bg-primary text-white">
        Recent Activities
      </div>

      <div className="card-body">

        <ul className="list-group">

          <li className="list-group-item">
            ✔ Purchased Health Insurance
          </li>

          <li className="list-group-item">
            ✔ Premium Paid Successfully
          </li>

          <li className="list-group-item">
            ✔ Claim Submitted
          </li>

          <li className="list-group-item">
            ✔ Policy Renewal Reminder
          </li>

        </ul>

      </div>

    </div>
  );
}

export default RecentActivity;