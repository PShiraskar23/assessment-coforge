import { useQuery } from "@tanstack/react-query";

import { getCharacterById } from "../api/characterApi";
import CharacterCard from "../components/characterCard";

const CharacterDetails = () => {
  const id = Number(window.location.pathname.split("/").pop());

  const {
    data: character,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["character", id],
    queryFn: () => getCharacterById(id),
    enabled: !!id,
  });

  if (isLoading)
    return (
      <div className="flex bg-purple-100 text-4xl font-bold h-screen w-screen justify-center items-center">
        Loading character...
      </div>
    );
  if (isError)
    return (
      <div className="flex bg-purple-100 text-4xl text-red-800 font-bold h-screen w-screen justify-center items-center">
        Error: {(error as Error).message}
      </div>
    );
  if (!character)
    return (
      <div className="bg-purple-100 text-red-700 text-4xl font-semibold w-full h-screen flex justify-center items-center">
        No character found
      </div>
    );

  return (
    <div className="bg-purple-100 w-full h-screen flex justify-center items-center">
      <CharacterCard character={character} />
    </div>
  );
};

export default CharacterDetails;
