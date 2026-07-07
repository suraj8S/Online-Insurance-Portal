function DashboardCards() {

  const cards = [

    {
      title: "My Policies",
      value: 5,
      color: "primary",
    },

    {
      title: "Claims",
      value: 2,
      color: "success",
    },

    {
      title: "Payments",
      value: "₹15,000",
      color: "warning",
    },

    {
      title: "Renewals",
      value: 1,
      color: "danger",
    }

  ];

  return (

    <div className="row mt-4">

      {cards.map((card, index) => (

        <div className="col-md-3 mb-4" key={index}>

          <div className={`card border-0 shadow bg-${card.color} text-white`}>

            <div className="card-body text-center">

              <h5>{card.title}</h5>

              <h2>{card.value}</h2>

            </div>

          </div>

        </div>

      ))}

    </div>

  );

}

export default DashboardCards;