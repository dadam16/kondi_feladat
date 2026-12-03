
import { useEffect, useState } from "react";
import { adatModositas, adatokLekerese, adatokMentese, adatTorlese } from "../api/api";
import type { Felhasznalo } from "../type/type";

function AdminOldal() {
  const [felhasznalo, setFelhasznalo] = useState<Felhasznalo[]>([]);
  const [felhasznaloNev, setFelhasznaloNev] = useState<string>("");
  const [felhasznaloKor, setFelhasznaloKor] = useState<number>(0);
  const [felhasznaloTipus, setFelhasznaloTipus] = useState<string>("");
  const [felhasznaloBerletKezdet, setFelhasznaloBerletKezdet] = useState<string>("");
  const [felhasznaloAktiv, setFelhasznaloAktiv] = useState<boolean>(false);
  const [editId,SetEditId] = useState<string | null>(null)

  useEffect(() => {
    const adatokBetoltese = async () => {
      try {
        const eredemeny: Felhasznalo[] = await adatokLekerese();
        setFelhasznalo(eredemeny);
      } catch (error) {
        console.log("Hiba történt");
      }
    };
    adatokBetoltese();
  }, []);

  async function felhasznaloFelvetel(e) {
    e.preventDefault();
    const ujFelhasznalo = {
      name: felhasznaloNev.trim(),
      age: Number(felhasznaloKor),
      tipus: felhasznaloTipus,
      tagsagKezdete: felhasznaloBerletKezdet,
      aktiv: felhasznaloAktiv,
    };
    try {
      await adatokMentese(ujFelhasznalo);

      const eredemeny = await adatokLekerese();
      setFelhasznalo(eredemeny)

      setFelhasznaloNev("")
      setFelhasznaloKor(0)
      setFelhasznaloTipus("")
      setFelhasznaloBerletKezdet("")
      setFelhasznaloAktiv(false)

    } catch (error) {
      console.log("Hiba történt")
    }
  }

  async function handleFelhasznaloTorles(id) {
    try {
      await adatTorlese(id)

      const eredemeny = await adatokLekerese();
      setFelhasznalo(eredemeny)

    } catch (error) {
      console.log("Hiba történt")
    }
  }

  async function handleFelhasznaloModosítas(id, adatok) {
    try {
      await adatModositas(id, adatok)

      const eredemeny = await adatokLekerese();
      setFelhasznalo(eredemeny)
    } catch (error) {
      console.log("Hiba történt")
    }
  }



  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Admin</h1>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Felhasználók listája</h4>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Név</th>
                  <th>Kor</th>
                  <th>Bérlet típus</th>
                  <th>Tagság kezdete</th>
                  <th>Aktív</th>
                  <th>Parancsok</th>
                </tr>
              </thead>
              <tbody>
                {felhasznalo.map((felhasznalo) => (
                  <tr key={felhasznalo.id}>
                    <td>{felhasznalo.name}</td>
                    <td>{felhasznalo.age}</td>
                    <td>{felhasznalo.tipus}</td>
                    <td>{felhasznalo.tagsagKezdete}</td>
                    <td>{felhasznalo.aktiv ? "✅" : "❌"}</td>
                    <td>
                      <div className="d-flex flex-wrap justify-content-center gap-2">
                        <button className="btn btn-danger btn-sm" onClick={() => handleFelhasznaloTorles(felhasznalo.id)}>Törlés</button>
                        <button className="btn btn-primary btn-sm" onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { aktiv: !felhasznalo.aktiv })}>Aktív-e</button>
                        <button className="btn btn-success btn-sm" onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age + 1 })}>Kor növelése</button>
                        <button className="btn btn-warning btn-sm" onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age - 1 })}>Kor csökkentése</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
          
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">Új felhasználó felvétele</h4>
        </div>

        <div className="card-body">
          
            <div className="mb-3">
              <label className="form-label">Név:</label>
              <input
                type="text"
                className="form-control"
                value={felhasznaloNev}
                onChange={(e) => setFelhasznaloNev(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Kor:</label>
              <input
                type="number"
                className="form-control"
                value={felhasznaloKor}
                onChange={(e) => setFelhasznaloKor(Number(e.target.value))}
              />
            </div>

            <div className="mb-3">
              <label className="form-label d-block">Bérlet típusa:</label>

              <div className="form-check">
                <input
                  type="radio"
                  className="form-check-input"
                  name="choice"
                  value="Havi bérlet"
                  checked={felhasznaloTipus === "Havi bérlet"}
                  onChange={(e) => setFelhasznaloTipus(e.target.value)}
                />
                <label className="form-check-label">Havi bérlet</label>
              </div>

              <div className="form-check">
                <input
                  type="radio"
                  className="form-check-input"
                  name="choice"
                  value="Negyedéves bérlet"
                  checked={felhasznaloTipus === "Negyedéves bérlet"}
                  onChange={(e) => setFelhasznaloTipus(e.target.value)}
                />
                <label className="form-check-label">Negyedéves bérlet</label>
              </div>

              <div className="form-check">
                <input
                  type="radio"
                  className="form-check-input"
                  name="choice"
                  value="Éves bérlet"
                  checked={felhasznaloTipus === "Éves bérlet"}
                  onChange={(e) => setFelhasznaloTipus(e.target.value)}
                />
                <label className="form-check-label">Éves bérlet</label>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Tagság kezdete:</label>
              <input
                type="date"
                className="form-control"
                value={felhasznaloBerletKezdet}
                onChange={(e) => setFelhasznaloBerletKezdet(e.target.value)}
              />
            </div>

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                checked={felhasznaloAktiv}
                onChange={(e) => setFelhasznaloAktiv(e.target.checked)}
              />
              <label className="form-check-label">Aktív</label>
            </div>

            <button onClick={felhasznaloFelvetel} className="btn btn-success w-100">
              Felhasználó felvétele
            </button>
          
       </div>
      </div>
    </div>
  );
}

export default AdminOldal;