import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Character } from "../types/Character";
import CharacterThumb from "../components/CharacterThumb";
import "./HomePage.css";

function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");
  const [selectedWeapons, setSelectedWeapons] = useState<string[]>([]);
  const [selectedStats, setSelectedStats] = useState<string[]>([]);
  const [ascending, setAscending] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3000/characters");
      const cleanData = (await rawData.json()) as Character[];

      setCharacters(cleanData);
    }

    fetchData();
  }, []);

  const hToggleWeapon = (weapon: string) => {
    if (selectedWeapons.includes(weapon)) {
      setSelectedWeapons(
        selectedWeapons.filter((selectedWeapon) => {
          return selectedWeapon !== weapon;
        }),
      );
    } else {
      setSelectedWeapons([...selectedWeapons, weapon]);
    }
  };

  const hToggleStat = (stat: string) => {
    if (selectedStats.includes(stat)) {
      setSelectedStats(
        selectedStats.filter((selectedStat) => {
          return selectedStat !== stat;
        }),
      );
    } else {
      setSelectedStats([...selectedStats, stat]);
    }
  };

  function getScore(character: Character) {
    let total = 0;

    if (selectedStats.includes("strength")) {
      total = total + character.strength;
    }
    if (selectedStats.includes("defense")) {
      total = total + character.defense;
    }
    if (selectedStats.includes("magic")) {
      total = total + character.magic;
    }
    if (selectedStats.includes("resistance")) {
      total = total + character.resistance;
    }
    if (selectedStats.includes("speed")) {
      total = total + character.speed;
    }
    if (selectedStats.includes("charm")) {
      total = total + character.charm;
    }

    return total;
  }

  const FiltreCharacters = characters.filter((character) => {
    const matchName = character.name
      .toLowerCase()
      .includes(search.toLowerCase());

    let matchWeapon = true;
    if (selectedWeapons.length > 0) {
      matchWeapon = selectedWeapons.includes(character.weapon);
    }

    return matchName && matchWeapon;
  });

  if (selectedStats.length > 0) {
    FiltreCharacters.sort((a, b) => getScore(b) - getScore(a));

    if (ascending) {
      FiltreCharacters.reverse();
    }
  }

  let arrow = "↓";
  if (ascending) {
    arrow = "↑";
  }

  return (
    <div>
      <h1 className="search">Rechercher un personnage :</h1>
      <div className="search-row">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Barre de recherche"
            aria-label="Rechercher un personnage"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <button onClick={() => setAscending(!ascending)}>{arrow}</button>
      </div>

      <section className="filters">
        <div>
          <p className="filter-title">Statistiques :</p>
          <div className="filter-options">
            <label>
              <input type="checkbox" onChange={() => hToggleStat("strength")} />
              Force
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleStat("defense")} />
              Défense
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleStat("magic")} />
              Magie
            </label>

            <label>
              <input
                type="checkbox"
                onChange={() => hToggleStat("resistance")}
              />
              Résistance
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleStat("speed")} />
              Vitesse
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleStat("charm")} />
              Charme
            </label>
          </div>
        </div>

        <div>
          <p className="filter-title">Armes :</p>
          <div className="filter-options">
            <label>
              <input type="checkbox" onChange={() => hToggleWeapon("Hache")} />
              Hache
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleWeapon("Magie")} />
              Magie
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleWeapon("Lance")} />
              Lance
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleWeapon("Arc")} />
              Arc
            </label>

            <label>
              <input type="checkbox" onChange={() => hToggleWeapon("Épée")} />
              Épée
            </label>
          </div>
        </div>
      </section>

      <p>
        <Link className="create-link" to="/createCharacter">
          Créer un personnage
        </Link>
      </p>

      <ul className="characters">
        {FiltreCharacters.map((character) => (
          <li key={character.id}>
            <Link to={`/${character.id}`}>
              <CharacterThumb character={character} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
