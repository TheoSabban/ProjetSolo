import type { SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import "./CreateCharacterPage.css";

function CreateCharacterPage() {
  const navigate = useNavigate();

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch("http://localhost:3000/characters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate("/");
    toast("Personnage ajouté avec succès !");
  };

  return (
    <div className="create-page">
      <h1>Créer un nouveau personnage</h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom
          <input type="text" name="name" />
        </label>
        <label>
          Arme
          <input type="text" name="weapon" />
        </label>
        <label>
          Force
          <input type="number" name="strength" />
        </label>
        <label>
          Magie
          <input type="number" name="magic" />
        </label>
        <label>
          Vitesse
          <input type="number" name="speed" />
        </label>
        <label>
          Défense
          <input type="number" name="defense" />
        </label>
        <label>
          Résistance
          <input type="number" name="resistance" />
        </label>
        <label>
          Charme
          <input type="number" name="charm" />
        </label>
        <label>
          Lien de l'image
          <input type="text" name="img_url" />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </div>
  );
}

export default CreateCharacterPage;
