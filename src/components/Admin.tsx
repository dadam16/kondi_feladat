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
              <button onClick={() => handleFelhasznaloTorles(felhasznalo.id)}>Törlés</button>
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { aktiv: !felhasznalo.aktiv })}>Aktív-e</button>
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age + 1 })}>Kor növelése</button>
              <button onClick={() => handleFelhasznaloModosítas(felhasznalo.id, { age: felhasznalo.age - 1 })}>Kor csökkentése</button>
            </tr>
          ))}
        </tbody>
      </table>
      <form onSubmit={felhasznaloFelvetel}>
        <label>
          Név:
          <input
            type="text"
            value={felhasznaloNev}
            onChange={(e) => setFelhasznaloNev(e.target.value)}
          />
        </label>
        <br />
        <label>
          Kor:
          <input
            type="number"
            value={felhasznaloKor}
            onChange={(e) => setFelhasznaloKor(Number(e.target.value))}
          />
        </label>
        <br />
        <label>
          Havi bérlet:
          <input
            type="radio"
            name="choice"
            value="Havi bérlet"
            checked={felhasznaloTipus === "Havi bérlet"}
            onChange={(e) => setFelhasznaloTipus(e.target.value)}
          />
        </label><br />
        <label>
          Negyedéves bérlet:
          <input
            type="radio"
            name="choice"
            value="Negyedéves bérlet"
            checked={felhasznaloTipus === "Negyedéves bérlet"}
            onChange={(e) => setFelhasznaloTipus(e.target.value)}
          />
        </label><br />
        <label>
          Éves bérlet:
          <input
            type="radio"
            name="choice"
            value="Éves bérlet"
            checked={felhasznaloTipus === "Éves bérlet"}
            onChange={(e) => setFelhasznaloTipus(e.target.value)}
          />
        </label>
        <label>
          <br />
          Tagság kezdete:
          <input
            type="date"
            value={felhasznaloBerletKezdet}
            onChange={(e) => setFelhasznaloBerletKezdet(e.target.value)}
          />
        </label>
        <br />
        <label>
          Aktív:
          <input
            type="checkbox"
            checked={felhasznaloAktiv}
            onChange={(e) => setFelhasznaloAktiv(e.target.checked)}
          />
        </label>
        <br />
        <button type="submit">Felhasználó felvétele</button>
      </form>
    </>
  );
}
export default AdminOldal;
