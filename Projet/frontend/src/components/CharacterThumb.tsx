import type { Character } from "../types/Character";
import "./CharacterThumb.css";

type CharacterThumbProps = {
  character: Character;
};

function CharacterThumb({ character }: CharacterThumbProps) {
  return (
    <figure className="character-thumb">
      <img src={character.img_url} alt={character.name} />
      <figcaption>{character.name}</figcaption>
    </figure>
  );
}

export default CharacterThumb;
