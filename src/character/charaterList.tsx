import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ChevronsLeft,
  ChevronsRight,
  RotateCcw,
} from "lucide-react";

import CharacterTable from "./characterTable";
import { getCharacters } from "../api/characterApi";

const CharaterList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = Number(searchParams.get("page")) || 1;
  const [page, setPage] = useState(initialPage);
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => getCharacters(page),
    staleTime: 1000 * 60 * 2,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    setSearchParams({ page: String(page) });
    localStorage.setItem("page", String(page));
  }, [page, setSearchParams]);

  if (isLoading) return <p className="text-center  m-auto">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">{error.message}</p>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between  mb-6 relative">
        <Link
          to="/characters"
          className="p-1 rounded border hover:bg-gray-200 transition"
        >
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-3xl font-bold text-center absolute left-1/2 transform -translate-x-1/2">
          Rick & Morty Characters
        </h1>
      </div>

      <div className="flex gap-4 justify-end bg-white items-center mb-4 pr-4">
        <div className="flex gap-4 items-center justify-center">
          <div>
            Page {page} of {data?.info.pages}
          </div>
          <div className="flex gap-4 items-center ">
            <button
              disabled={!data?.info.prev}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className={`p-1 border rounded ${
                !data?.info.prev
                  ? "hover:bg-none opacity-50"
                  : "hover:bg-gray-200"
              }  transition-transform `}
            >
              <ChevronsLeft />
            </button>
            <button
              onClick={() => refetch()}
              className=" flex gap-2 justify-center items-center p-1 px-2 rounded-md border bg-blue-500 hover:bg-blue-400 text-white transition"
            >
              <RotateCcw size={16} /> Refresh
            </button>
            <button
              disabled={!data?.info.next}
              onClick={() => setPage((prev) => prev + 1)}
              className={`p-1 border rounded ${
                !data?.info.next
                  ? "hover:bg-none opacity-50"
                  : "hover:bg-gray-200"
              }`}
            >
              <ChevronsRight />
            </button>
          </div>
        </div>
      </div>

      <CharacterTable data={data?.results} />
    </div>
  );
};

export default CharaterList;
