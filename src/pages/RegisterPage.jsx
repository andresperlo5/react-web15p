import { useState } from "react";

const RegisterPage = () => {
  const [formReg, setFormReg] = useState({
    userName: "",
    emailUser: "",
    userPass: "",
    userRepPass: "",
    userCheck: false,
  });

  const handleChangeFormReg = (event) => {
    if (event.target.name === "userCheck") {
      setFormReg({ ...formReg, [event.target.name]: event.target.checked });
    } else {
      setFormReg({ ...formReg, [event.target.name]: event.target.value });
    }
  };

  const handleClickFormReg = (event) => {
    event.preventDefault();
    console.log(formReg);
  };

  return (
    <>
      <div className="d-flex justify-content-center mt-12">
        <form>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Correo Usuario
            </label>
            <input
              type="email"
              name="emailUser"
              value={formReg.emailUser}
              onChange={handleChangeFormReg}
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Nombre Usuario
            </label>
            <input
              type="text"
              name="userName"
              value={formReg.userName}
              onChange={handleChangeFormReg}
              className="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Contraseña
            </label>
            <input
              name="userPass"
              value={formReg.userPass}
              onChange={handleChangeFormReg}
              type="password"
              className="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Repetir Contraseña
            </label>
            <input
              name="userRepPass"
              value={formReg.userRepPass}
              onChange={handleChangeFormReg}
              type="password"
              className="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <div className="mb-3 form-field">
            <input
              type="checkbox"
              id="exampleCheck1"
              className="check"
              name="userCheck"
              onChange={handleChangeFormReg}
            />
            <label htmlFor="exampleCheck1">
              Aceptar terminos y condiciones
            </label>
          </div>
          <div className="text-center mt-8">
            <button
              type="submit"
              className="btn-solid theme-primary"
              onClick={handleClickFormReg}
            >
              Enviar Datos
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default RegisterPage;
