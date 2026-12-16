function Hero() {
  return (
    <section id="inicio" className="py-5 mt-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-4 text-center">
            <img
              src="https://via.placeholder.com/200"
              alt="Foto de perfil"
              className="rounded-circle img-fluid"
            />
          </div>
          <div className="col-12 col-md-8 text-center text-md-start">
            <h1 className="display-4">Mari Paz Sanz Nadal</h1>
            <p className="lead">Frase de presentación breve y directa.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
