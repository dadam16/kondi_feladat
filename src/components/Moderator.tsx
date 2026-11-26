
import { useEffect, useState } from "react";
import { adatModositas, adatokLekerese } from "../api/api";
import type { Felhasznalo } from "../type/type";

function ModeratorOldal() {
  const [felhasznalo, setFelhasznalo] = useState<Felhasznalo[]>([]);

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
      <h1 className="text-center mb-4">Moderátor</h1>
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
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { aktiv: !felhasznalo.aktiv })}
                        >
                          Aktív-e
                        </button>

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age + 1 })}
                        >
                          Kor növelése
                        </button>

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age - 1 })}
                        >
                          Kor csökkentése
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModeratorOldal;
