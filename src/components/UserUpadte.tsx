
import { useEffect, useState } from "react";
import {  adatokLekerese } from "../api/api";
import type { Felhasznalo } from "../type/type";

function UserUpdate() {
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

  function editUser(user: Felhasznalo){
    SetEditId(user.id);
    setFelhasznaloNev(user.name);
    setFelhasznaloKor(user.age);
    setFelhasznaloBerletKezdet(user.tagsagKezdete);
    setFelhasznaloTipus(user.tipus);
    setFelhasznaloAktiv(user.aktiv)

  }

  async function felhasznaloUpdate(){
    if(editId === null) return;
    const updateUserData = {
      id:editId,
      name:felhasznaloNev,
      age:Number(felhasznaloKor),
      tipus:felhasznaloTipus,
      tagsagKezdete:felhasznaloBerletKezdet,
      aktiv:felhasznaloAktiv
    }
    try {
       const valasz = await fetch("http://localhost:3000/felhasznalok/"+ editId,{
        method:"PATCH",
        headers:{ "Content-type": "application/json"},
        body:JSON.stringify(updateUserData)
       })
       if(!valasz.ok){
        throw new Error("A módosítás nem sikerült")
       }
       
      setFelhasznalo((elozo) =>
        elozo.map((user) => (user.id === editId ? updateUserData : user)),
      );
      cancelEdit()
    } catch (error) {
      console.log("Hiba" + error.message)
    }
  }

  function cancelEdit(){
    SetEditId(null)
    setFelhasznaloNev("")
    setFelhasznaloKor(0)
    setFelhasznaloBerletKezdet("")
    setFelhasznaloTipus("")
    setFelhasznaloAktiv(false)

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
                         <button className="btn btn-warning btn-sm" onClick={() => editUser(felhasznalo)}>⚙️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {    editId !== null &&(
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">Felhasználó módosítása</h4>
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

            <button onClick={felhasznaloUpdate} className="btn btn-success w-50">
              Mentés
            </button>

            <button onClick={cancelEdit} className="btn btn-success w-50">
              Mégse
            </button>
          
       </div>
      </div>)
}
    </div>
    
  );
}

export default UserUpdate;