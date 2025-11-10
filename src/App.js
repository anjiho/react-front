import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// import 'tailwindcss';
// import 'tailwindcss/components';
// import 'tailwindcss/utilities';

import { Route, Routes } from 'react-router-dom';
import Home from './routers/Home';
import BoardList from './routers/BoardList';
import BoardDetail from './routers/BoardDetail';
import BoardWrite from './routers/BoardWrite';
import MemberReg from './routers/MemberReg';


function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/board' element={<BoardList/>}/>
      <Route path='/board/:idx' element={<BoardDetail/>}/>
      <Route path='/board/write' element={<BoardWrite/>}/>
      <Route path='/member/reg' element={<MemberReg/>}/>

    </Routes>
  );
}

export default App;
