import React, { useEffect, useState } from 'react';
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import SyntaxHighlighter from 'react-syntax-highlighter';
import ReactMarkdown from "react-markdown";

export const Answer = ({ ans, totalResult, index, type }) => {
  const [heading, setHeading] = useState(false);
  const [answer, setAnswer] = useState(ans);

  const renderer = {
    code({ inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');

      if (!inline && match) {
        return (
          <SyntaxHighlighter
            language={match[1]}
            style={dark}
            {...props}
          >
            {String(children).replace(/\n$/, '')}
          </SyntaxHighlighter>
        );
      }

      // fallback for inline code
      return <code className="bg-gray-200 px-1 rounded">{children}</code>;
    },
  };

  useEffect(() => {
    if (/^(\*\*).*(\*\*)$/.test(ans)) {
      setHeading(true);
      setAnswer(ans.replace(/^(\*\*)|(\*\*)$/g, ''));
    }
  }, [ans]);

  return (
    <>
      {index === 0 && totalResult > 1 ? (
        <span className="pt-2 text-xl block text-black dark:text-white">
          {answer}
        </span>
      ) : heading ? (
        <span className="pt-2 text-lg block text-black dark:text-white">
          {answer}
        </span>
      ) : (
        <span className={`${type === 'q' ? 'pl-1' : 'pl-5'} text-black dark:text-white`}>
          <ReactMarkdown components={renderer}>{answer}</ReactMarkdown>
        </span>
      )}
    </>
  );
};
