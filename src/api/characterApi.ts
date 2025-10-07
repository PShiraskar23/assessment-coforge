import axios from "axios";

import type { Character, CharactersPage } from "../types/characterInterfaces";

export async function getCharacters(page = 1): Promise<CharactersPage> {
  const url = `https://rickandmortyapi.com/api/character?page=${page}`;
  const res = await axios.get(url);
  return res.data;
}

export async function getCharacterById(id: number): Promise<Character> {
  const url = `https://rickandmortyapi.com/api/character/${id}`;
  const res = await axios.get(url);
  return res.data;
}
