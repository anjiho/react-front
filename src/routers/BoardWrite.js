import axios from "axios";
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BoardWrite = () => {
    const navigate = useNavigate();

    const token = localStorage.getItem("test-token");

    const [touched, setTouched] = useState({
      titleTouched : false,
      contentTouched : false
    });
    
    const handleBlur = (field) => {
        setTouched( (prev) => ({ ...prev, [field] : true }) )
    }

    const [board, setBoard] = useState({
        title : '',
        contents : '',
        createdBy : token ? JSON.parse(token).id : ''
    });

    const {title, contents, createdBy} = board;

    const onChange = (e) => {
        const {value, name} = e.target;
        setBoard({
            ...board,
            [name] : value      
        });
    };

    const titleInput = useRef(null);
    const contentInput = useRef(null);

    const save = async () => {
      if (!titleInput.current.value) {
        titleInput.current.focus();
        return;
      }
      if (!contentInput.current.value) {
        contentInput.current.focus();
        return;
      }
      

      await axios.post('/api/board/save', board)
          .then((res) => {
              console.log(res);
              if (res.status <= 204) {
                  if (!res.data.isSuccess) {
                      alert('등록실패.');    
                  } else {
                      alert('등록되었습니다.');
                      navigate('/board');
                  }
              } else {
                  alert('등록실패.');    
              }
          });
    };

    const cancel = () => {
      navigate('/board');
    }

    return (
        <div>
        <div>
          <span>제목</span>
          <input type="text" 
                 name="title" 
                 value={title}  
                 onChange={onChange} 
                 ref={titleInput} 
                 onBlur={() => handleBlur("titleTouched") }
          />
          {touched.titleTouched && board.title.trim() === "" && (
            <p>제목을 입력하세요.</p>
          )}
        </div>
        <br />
        <div>
          <span>작성자</span>
          <input
            type="text"
            name="createdBy"
            value={createdBy}
            onChange={onChange}
            disabled
          />
        </div>
        <br />
        <div>
          <span>내용</span>
          <textarea
            name="contents"
            cols="30"
            rows="10"
            value={contents}
            onChange={onChange}
            ref={contentInput}
            onBlur={() => handleBlur("contentTouched") }
          />
          {touched.contentTouched && board.title.trim() === "" && (
            <p>제목을 입력하세요.</p>
            )}
        </div>
        <br />
        <div>
          <button onClick={save}>저장</button>
          <button onClick={cancel}>취소</button>
        </div>
      </div>
    );
};


export default BoardWrite;