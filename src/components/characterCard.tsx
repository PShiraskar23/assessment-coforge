import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import type { Character } from "../types/characterInterfaces";

const CharacterCard = ({ character }: { character: Character }) => {
  const page = localStorage.getItem("page");
  return (
    <div className="border bg-purple-300 rounded-3xl">
      <div className="pl-6 pt-6 flex ">
        <Link
          to={`/chracters?page=${page}`}
          className="border p-1 rounded border-gray-400 "
        >
          <ArrowLeft size={18} />
        </Link>
      </div>
      <div className="flex flex-col gap-4 p-6 pt-4">
        <div>
          <img
            src={character.image}
            alt={character.name}
            className="w-[300px] h-[300px] rounded-xl justify-self-center"
          />
        </div>

        <div className=" w-full max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">
            {character.name}
          </h2>

          <table className="min-w-full">
            <tbody>
              <tr>
                <td className="px-4 py-2 font-semibold">Status</td>
                <td className="px-4 py-2 ">{character.status}</td>
              </tr>

              <tr>
                <td className="px-4 py-2 font-semibold">Species</td>
                <td className="px-4 py-2">{character.species}</td>
              </tr>

              <tr>
                <td className="px-4 py-2 font-semibold">Gender</td>
                <td className="px-4 py-2">{character.gender}</td>
              </tr>

              <tr>
                <td className="px-4 py-2 font-semibold">Origin</td>
                <td className="px-4 py-2">{character.origin.name}</td>
              </tr>

              <tr>
                <td className="px-4 py-2 font-semibold">Location</td>
                <td className="px-4 py-2">{character.location.name}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
