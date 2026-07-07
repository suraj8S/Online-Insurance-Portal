import health from "../assets/images/health.jpg";
import life from "../assets/images/life.jpg";
import car from "../assets/images/car.jpg";
import travel from "../assets/images/travel.jpg";

function Categories() {

  const categories = [
    {
      title: "Health Insurance",
      image: health,
      description: "Protect yourself and your family with comprehensive health insurance."
    },
    {
      title: "Life Insurance",
      image: life,
      description: "Secure your family's financial future with life insurance."
    },
    {
      title: "Vehicle Insurance",
      image: car,
      description: "Protect your car or bike against accidents and damages."
    },
    {
      title: "Travel Insurance",
      image: travel,
      description: "Travel worry-free with complete travel insurance coverage."
    }
  ];

  return (
    <div className="container py-5">

      <h2 className="text-center mb-5">
        Insurance Categories
      </h2>

      <div className="row">

        {categories.map((item, index) => (

          <div className="col-md-3 mb-4" key={index}>

            <div className="card shadow h-100">

              <img
                src={item.image}
                className="card-img-top"
                alt={item.title}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body">

                <h5>{item.title}</h5>

                <p>{item.description}</p>

                <button className="btn btn-primary">
                  Learn More
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Categories;