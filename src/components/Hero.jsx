import hero from "../assets/images/hero.jpg";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center">

        <div className="col-md-6">
          <h1 className="display-4 fw-bold">
            Protect Your Future Today
          </h1>

          <p className="lead mt-3">
            Compare insurance plans, purchase policies,
            renew online and track your claims with ease.
          </p>

          <button className="btn btn-primary btn-lg me-3">
            Get Started
          </button>

          <button className="btn btn-outline-primary btn-lg">
            View Policies
          </button>
        </div>

        <div className="col-md-6 text-center">
          <img
            src={hero}
            className="img-fluid rounded shadow"
            alt="Insurance"
          />
        </div>

      </div>
    </section>
  );
}
console.log(hero);

export default Hero;