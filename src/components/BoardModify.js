/* Board.js */
import React from 'react';

const BoardModify = ({ idx, title, contents, onChange, updateFunc }) => {
  return (
    <div>
      <input type='hidden' name='id' defaultValue={idx} onChange={onChange}/>
      제목 : <input type='text' name='title' defaultValue={title} onChange={onChange}/>
      <br/>
      내용 : <textarea name='contents' defaultValue={contents} onChange={onChange} rows={10} cols={30}/>
      <br/>
      <button onClick={updateFunc}>수정</button>
      <hr />
    </div>
  );
};

export default BoardModify;