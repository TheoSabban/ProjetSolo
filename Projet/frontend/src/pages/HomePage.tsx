import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Character } from "../types/Character";
import "./HomePage.css";

function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3000/characters");
      const cleanData = (await rawData.json()) as Character[];

      setCharacters(cleanData);
    }

    fetchData();
  }, []);

  const FiltreCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1>Fire Emblem Characters</h1>

      <p className="search">Rechercher un personnage :</p>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Barre de recherche"
          aria-label="Rechercher un personnage"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <p>
        <Link to="/createCharacter">Créer un personnage</Link>
      </p>

      <ul>
        {FiltreCharacters.map((character) => (
          <li key={character.id}>
            <Link to={`/${character.id}`}>{character.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
