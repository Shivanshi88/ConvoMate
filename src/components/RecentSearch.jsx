import React from "react";
import { MdDelete } from "react-icons/md";

export const RecentSearch = ({ recentHistory, setrecentHistory, setselectedHistory }) => {

  const clearHistory = () => {
    localStorage.removeItem("history");
    setrecentHistory([]);  
  };

  return (
    <>
      <div className="col-span-1 dark:bg-zinc-800 bg-red-100 pt-3">
        <h1 className="flex text-xl dark:text-white  text-zinc-800 justify-center items-center gap-2">
          <span>Recent Search</span>
          <button onClick={clearHistory} className="cursor-pointer">
            <MdDelete />
          </button>
        </h1>

        <ul className="text-left overflow-auto mt-2">
          {recentHistory.map((item, index) => (
            <li
              onClick={() => setselectedHistory(item)}
              className="p-1 pl-5 truncate text-zinc-400 cursor-pointer dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800 text-zinc-400 px-5"
              key={index}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
