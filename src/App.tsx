
import { useState } from "react";
import AdminOldal from "./components/Admin";
import ModeratorOldal from "./components/Moderator";
import FelhasznaloOldal from "./components/Felhasznalo";
import "bootstrap/dist/css/bootstrap.min.css";
import UserUpdate from "./components/UserUpadte";

function App() {
  const [oldal, setOldal] = useState("felhasznalo");

  return (
    <>
      <header className="bg-dark text-white text-center py-4 shadow">
        <h1 className="mb-0">Kondi tagok</h1>
      </header>

      <nav className="navbar navbar-expand bg-primary shadow-sm">
        <div className="container justify-content-center">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <button
              className={`btn ${oldal === "felhasznalo" ? "btn-light text-primary" : "btn-outline-light"}`}
              onClick={() => setOldal("felhasznalo")}
            >
              Felhasználó
            </button>

            <button
              className={`btn ${oldal === "moderator" ? "btn-light text-primary" : "btn-outline-light"}`}
              onClick={() => setOldal("moderator")}
            >
              Moderátor
            </button>

            <button
              className={`btn ${oldal === "admin" ? "btn-light text-primary" : "btn-outline-light"}`}
              onClick={() => setOldal("admin")}
            >
              Admin
            </button>

            <button
              className={`btn ${oldal === "userupdate" ? "btn-light text-primary" : "btn-outline-light"}`}
              onClick={() => setOldal("userupdate")}
            >
              UserUpdate
            </button>
          </div>
        </div>
      </nav>

      <main className="container-fluid p-3 p-md-4">
        <div className="bg-light rounded shadow-sm p-3 p-md-4">
          {oldal === "felhasznalo" && <FelhasznaloOldal />}
          {oldal === "moderator" && <ModeratorOldal />}
          {oldal === "admin" && <AdminOldal />}
          {oldal === "userupdate" && <UserUpdate />}
        </div>
      </main>
    </>
  );
}

export default App;
