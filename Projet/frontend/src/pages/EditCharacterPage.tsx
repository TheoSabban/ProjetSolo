import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import type { Character } from "../types/Character";
import "./EditCharacterPage.css";

function EditCharacterPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/characters/${id}`);
      const cleanData = (await rawData.json()) as Character;

      setCharacter(cleanData);
    }

    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/characters/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/${id}`);
    toast("Personnage modifié avec succès !");
  };

  if (!character) return <p>Chargement du personnage n°{id}...</p>;

  return (
    <article className="edit-page">
      <h1>
        Édition du personnage n°{id} : {character.name}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom
          <input type="text" name="name" defaultValue={character.name} />
        </label>
        <label>
          Arme
          <input type="text" name="weapon" defaultValue={character.weapon} />
        </label>
        <label>
          Force
          <input
            type="number"
            name="strength"
            defaultValue={character.strength}
          />
        </label>
        <label>
          Magie
          <input type="number" name="magic" defaultValue={character.magic} />
        </label>
        <label>
          Vitesse
          <input type="number" name="speed" defaultValue={character.speed} />
        </label>
        <label>
          Défense
          <input
            type="number"
            name="defense"
            defaultValue={character.defense}
          />
        </label>
        <label>
          Résistance
          <input
            type="number"
            name="resistance"
            defaultValue={character.resistance}
          />
        </label>
        <label>
          Charme
          <input type="number" name="charm" defaultValue={character.charm} />
        </label>
        <label>
          Lien de l'image
          <input type="text" name="img_url" defaultValue={character.img_url} />
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}

export default EditCharacterPage;
