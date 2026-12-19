const FooterC = () => {
  return (
    <>
      <section className="d-flex flex-wrap justify-content-between align-items-center p-5 bg-1 mt-12">
        <div className="img-logo">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/070/808/869/small/angry-yellow-duck-mascot-logo-on-shield-emblem-free-png.png"
            alt="logo"
          />
        </div>

        <ul>
          <li className="nav-item">
            <a href="" className="nav-link">
              Facebook
            </a>
          </li>
          <li className="nav-item">
            <a href="" className="nav-link">
              Instagram
            </a>
          </li>
          <li className="nav-item">
            <a href="" className="nav-link">
              TikTok
            </a>
          </li>
        </ul>

        <ul>
          <li className="nav-item">
            <a href="" className="nav-link">
              Trabaja con nosotros
            </a>
          </li>
          <li className="nav-item">
            <a href="" className="nav-link">
              Terminos y condiciones
            </a>
          </li>
          <li className="nav-item">
            <a href="" className="nav-link">
              Contacto
            </a>
          </li>
        </ul>

        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14240.42622484248!2d-65.22559963628863!3d-26.836562958478055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d3ad7f30f1d%3A0xf8606cd659b8e3e4!2sRollingCode%20School!5e0!3m2!1ses-419!2sar!4v1797566975350!5m2!1ses-419!2sar"
            width="300"
            height="250"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </section>
    </>
  );
};

export default FooterC;
