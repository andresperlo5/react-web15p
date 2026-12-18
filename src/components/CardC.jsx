const CardC = ({ idProducto, title, description, price, image }) => {
  return (
    <>
      <section className="card">
        <img src={image} className="card-img-top" alt="..." />
        <div className="card-body">
          <h4 className="card-title text-truncate">{title}</h4>
          <p className="card-text">${price}</p>
          <p className="card-text text-truncate">{description}</p>
          <div className="text-center">
            <a
              href={`/detail-product?id=${idProducto}`}
              className="btn-solid theme-primary w-50"
            >
              Ver Mas
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default CardC;
