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
    <>
      <table>
        <thead>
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
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { aktiv: !felhasznalo.aktiv })}>Aktív-e</button>
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age + 1 })}>Kor növelése</button>
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age - 1 })}>Kor csökkentése</button>
            </tr>
          ))}
        </tbody>
      </table>

    </>
  );
}
export default ModeratorOldal;
