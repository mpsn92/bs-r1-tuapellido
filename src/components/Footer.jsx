import { Github, Linkedin } from "react-bootstrap-icons";
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      id="contacto"
      className="bg-body-tertiary text-white text-center py-3"
    >
      <div className="container">
        <p className="mb-1">
          <a href="#" className="text-white me-3">
            GitHub
          </a>
          <a href="#" className="text-white me-3">
            LinkedIn
          </a>
          <a href="#" className="text-white">
            Twitter
          </a>
          <Github className="me-2" />
          <Linkedin />
        </p>
        <small>
          &copy; {year} Mari Paz Sanz Nadal. Todos los derechos reservados.
        </small>
      </div>
    </footer>
  );
}
export default Footer;
