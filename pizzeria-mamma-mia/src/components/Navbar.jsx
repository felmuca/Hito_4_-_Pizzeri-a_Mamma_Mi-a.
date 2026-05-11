const Navbar = ({ setPage }) => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Pizzería Mamma Mia!</span>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => setPage('home')}
          >
            🍕 Home
          </button>

          {token ? (
            <>
              <button className="btn btn-outline-light btn-sm">
                🔓 Profile
              </button>

              <button className="btn btn-outline-light btn-sm">
                🔒 Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={() => setPage('login')}
              >
                🔐 Login
              </button>

              <button
                className="btn btn-outline-light btn-sm"
                onClick={() => setPage('register')}
              >
                🔐 Register
              </button>
            </>
          )}

          <button
  className="btn btn-outline-info btn-sm"
  onClick={() => setPage('cart')}
>
  🛒 Total: ${total.toLocaleString('es-CL')}
</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;