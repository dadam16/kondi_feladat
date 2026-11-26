
import { useEffect, useState } from "react";
import { adatokLekerese } from "../api/api";
import type { Felhasznalo } from "../type/type";

function FelhasznaloOldal() {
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

  return (
    <div className="container mt-4">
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

export default FelhasznaloOldal;
