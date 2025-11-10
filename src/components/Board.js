/* Board.js */
import React from 'react';

const Board = ({ title, contents, createdDate }) => {
  return (
    <div>
      <h2>{title}</h2>
      <h5>{createdDate}</h5>
      <hr />
      <p>{contents}</p>
    </div>
  );
};

export default Board;