import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Board from "../components/Board";
import BoardModify from "../components/BoardModify";

const BoardDetail = () => {

    const navigate = useNavigate();

    const { idx } = useParams();
    const [ searchParams ] = useSearchParams();
    const mode = searchParams.get('mode');

    const [loading, setLoading] = useState(true);
    const [board, setBoard] = useState({});
    const getBoardDetail = async () => {
        const res = await (await axios.get(`/api/board/detail/${idx}`)).data;
        setBoard(res);
        setLoading(false);
    }

    const [modify, setModify] = useState({
            idx : idx,
            title : '',
            contents : ''
    });

    const onChangeBoard = (e) => {
      const {value, name} = e.target;
      setModify({
        ...modify,
        [name] : value
      });
    };

    const modifyBoard = async () => {
      console.log(modify);
      if (modify.title === '' && modify.contents === '') {
        alert('변경사항이 없음');
      } else {
          await axios.post('/api/board/modify', modify)
            .then((res) => {
              if (res.status <= 204) {
                if (!res.data.isSuccess) {
                    alert('수정실패.');    
                } else {
                    alert('수정되었습니다.');
                    navigate('/board');
                }
              } else {
                  alert('수정실패.');    
              }
            });
      }
    }

    useEffect(() => {
        getBoardDetail();
    }, []);

    return (
        <div>
          {loading ? (
            <h2>loading...</h2>
          ) : (
            mode === null ? (
            <Board
              title={board.title}
              contents={board.contents}
              createdDate={board.createdDate}
            />
            ) 
            :
            (
              <BoardModify
                idx={board.idx}
                title={board.title}
                contents={board.contents}
                onChange={onChangeBoard}
                updateFunc={modifyBoard}
              />
              
            )
          )}
          <hr/>
        </div>
        
    );
};


export default BoardDetail;