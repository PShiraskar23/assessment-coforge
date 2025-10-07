import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";

import type { Character } from "../types/characterInterfaces";

const columnHelper = createColumnHelper<Character>();

const columns = [
  columnHelper.accessor("image", {
    header: "Avatar",
    cell: (info) => (
      <img
        src={info.getValue()}
        alt="avatar"
        className="w-10 h-10 rounded-full object-cover shadow-sm border border-black"
      />
    ),
  }),
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => (
      <span className="font-medium text-gray-800">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const status = info.getValue();
      return <span className="px-2 py-1 text-xs">{status}</span>;
    },
  }),
  columnHelper.accessor("species", {
    header: "Species",
    cell: (info) => <span className="text-gray-700">{info.getValue()}</span>,
  }),
  columnHelper.accessor("gender", {
    header: "Gender",
    cell: (info) => <span className="text-gray-700">{info.getValue()}</span>,
  }),
  columnHelper.accessor((row) => row.origin.name, {
    id: "origin",
    header: "Origin",
    cell: (info) => <span className="text-gray-600">{info.getValue()}</span>,
  }),
  columnHelper.accessor((row) => row.location.name, {
    id: "location",
    header: "Location",
    cell: (info) => <span className="text-gray-600">{info.getValue()}</span>,
  }),
];

export default function CharacterTable({
  data,
}: {
  data: Character[] | undefined;
}) {
  const navigate = useNavigate();

  const table = useReactTable({
    data: data ? data : [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto border p-4 bg-white shadow-lg rounded-2xl">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-purple-300">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="p-4 text-left text-sm font-semibold tracking-wide border-b border-gray-200"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-100">
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="transition-colors duration-200 hover:bg-purple-100 cursor-pointer"
              onClick={() => navigate(`/characters/${row.original.id}`)}
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-4 py-3 text-sm text-gray-800 whitespace-nowrap"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
