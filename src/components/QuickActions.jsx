function QuickActions() {
  return (

    <div className="card shadow mt-4">

      <div className="card-header bg-success text-white">
        Quick Actions
      </div>

      <div className="card-body">

        <button className="btn btn-primary w-100 mb-3">
          Buy New Policy
        </button>

        <button className="btn btn-warning w-100 mb-3">
          Pay Premium
        </button>

        <button className="btn btn-success w-100">
          Submit Claim
        </button>

      </div>

    </div>

  );
}

export default QuickActions;