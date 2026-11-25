import type { Felhasznalo } from "../type/type";

export const adatokLekerese = async () => {
  try {
    const valasz = await fetch("http://localhost:3000/felhasznalok");
    const eredemeny: Felhasznalo[] = await valasz.json();
    if (!valasz.ok) {
      throw new Error("Hiba az adatok lekérésekor");
    }

    return eredemeny;
  } catch (error) {
    console.log("Hiba történt" + error.message);
  }
};

export const adatokMentese = async (ujFelhasznalo) => {
  try {
    const valasz = await fetch("http://localhost:3000/felhasznalok", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        ujFelhasznalo
      )
    });
    if (!valasz) {
      throw new Error("Hiba a mentés során!")
    }
  } catch (error) {
    console.log("Hiba történt" + error.message)
  }
}

export const adatTorlese = async (id) => {
  try {
    const valasz = await fetch(`http://localhost:3000/felhasznalok/${id}`, {
      method: "DELETE",

    })
    if (!valasz) {
      throw new Error("Hiba a törlés során!")
    }
  } catch (error) {
    console.log("Hiba történt" + error.message)
  }
}

export const adatModositas = async (id, adatok) => {
  try {
    const valasz = await fetch(`http://localhost:3000/felhasznalok/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adatok)
    })
    return valasz.json()
  } catch (error) {
    console.log("Hiba történt" + error.message)
  }

}
