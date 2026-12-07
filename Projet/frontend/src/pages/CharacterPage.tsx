import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import type { Character } from "../types/Character";
import "./CharacterPage.css";

function CharacterPage() {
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

  const hDeleteCharacter = async () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce personnage ?")) {
      await fetch(`http://localhost:3000/characters/${id}`, {
        method: "DELETE",
      });
      navigate("/");
      toast("Personnage supprimé avec succès !");
    }
  };

  if (!character) return <p>Chargement du personnage n°{id}...</p>;

  return (
    <article className="character-page">
      <h2>
        {character.name} <button onClick={hDeleteCharacter}>X</button>{" "}
        <Link to={`/editCharacter/${id}`}>Modifier</Link>
      </h2>
      <img src={character.img_url} alt={character.name} />

      <ul>
        <li>Arme : {character.weapon}</li>
        <li>Force : {character.strength}</li>
        <li>Magie : {character.magic}</li>
        <li>Vitesse : {character.speed}</li>
        <li>Défense : {character.defense}</li>
        <li>Résistance : {character.resistance}</li>
        <li>Charme : {character.charm}</li>
      </ul>
    </article>
  );
}

export default CharacterPage;
