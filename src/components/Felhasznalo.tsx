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
    <>
      <table>
        <thead>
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

    </>
  );
}
export default FelhasznaloOldal;
