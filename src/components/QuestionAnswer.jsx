import React from 'react'
import { Answer } from "./Answer";

export const QuestionAnswer = ({ item, index }) => {
  return (
    <div className={item.type === "q" ? "flex justify-end" : ""}>
      {item.type === "q" ? (
        <li className="text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-red-100 border-red-100 rounded-tl-3xl w-fit rounded-br-3xl rounded-bl-3xl ml-auto">
          <Answer
            ans={item.text}
            totalResult={1}
            index={index}
            type={item.type}
          />
        </li>
      ) : (
        item.text.map((ansItem, ansIndex) => (
          <li className="text-left p-1" key={`${index}-${ansIndex}`}>
            <Answer
              ans={ansItem}
              totalResult={item.text.length}
              index={ansIndex}
            />
          </li>
        ))
      )}
    </div>
  );
};
