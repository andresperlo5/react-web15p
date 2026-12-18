import CardC from "../components/CardC";
import FooterC from "../components/FooterC";
import NavbarC from "../components/NavbarC";

const HomePage = () => {
  const productosLs = JSON.parse(localStorage.getItem("productosApi")) || [];

  if (!productosLs.length) {
    const productosApi = fetch("https://fakestoreapi.com/products");
    productosApi
      .then((response) => response.json())
      .then((data) =>
        localStorage.setItem("productosApi", JSON.stringify(data)),
      );
  }

  return (
    <>
      <NavbarC />

      <h1 className="my-12 text-center">Nuestros Productos</h1>

      <div className="container">
        <div className="row">
          {productosLs.map((producto) => (
            <div key={producto.id} className="col-12 md:col-6 lg:col-4 my-5">
              <CardC
                idProducto={producto.id}
                title={producto.title}
                description={producto.description}
                price={producto.price}
                image={producto.image}
              />
            </div>
          ))}
        </div>
      </div>

      <FooterC />
    </>
  );
};

export default HomePage;
