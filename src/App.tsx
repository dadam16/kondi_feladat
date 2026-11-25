import { useState } from "react";
import AdminOldal from "./components/Admin";
import ModeratorOldal from "./components/Moderator";
import FelhasznaloOldal from "./components/Felhasznalo";


function App() {
  const [oldal, setOldal] = useState("felhasznalo");

  return (
    <>
      <h1>
        Kondi lista
      </h1>
      <nav>
        <div>
          <button
            onClick={() => setOldal("felhasznalo")}
          >
            Felhasználó
          </button>
          <button
            onClick={() => setOldal("moderator")}
          >
            Moderátor
          </button>
          <button
            onClick={() => setOldal("admin")}
          >
            Admin
          </button>
        </div>
      </nav>

      <div className="container-fluid p-3">
        {oldal === "felhasznalo" && <FelhasznaloOldal />}
        {oldal === "moderator" && <ModeratorOldal />}
        {oldal === "admin" && <AdminOldal />}
      </div>
    </>
  )
}

export default App
