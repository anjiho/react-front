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
import CarInfo from './routers/VehicleInfo';
import VehicleManage from './routers/VehicleManage';
import SnsLoginRedirect from './routers/SnsLoginRedirect';
import SnsLogoutRedirect from './routers/SnsLogoutRedirect';


function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/board' element={<BoardList/>}/>
      <Route path='/board/:idx' element={<BoardDetail/>}/>
      <Route path='/board/write' element={<BoardWrite/>}/>
      <Route path='/member/reg' element={<MemberReg/>}/>
      <Route path='/vehicle' element={<CarInfo/>}/>
      <Route path='/vehicle/manage' element={<VehicleManage/>}/>
      <Route path='/snsLoginRedirect' element={<SnsLoginRedirect/>}/>
      <Route path='/snsLogoutRedirect' element={<SnsLogoutRedirect/>}/>

    </Routes>
  );
}

export default App;
