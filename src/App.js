import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Route, Routes } from 'react-router-dom';
import Home from './routers/Home';
import BoardList from './pages/Board/List';
import BoardDetail from './pages/Board/Detail';
import BoardWrite from './pages/Board/Write';
import MemberReg from './routers/MemberReg';
import VehicleInfo from './pages/Vehicle/VehicleInfo';
import VehicleManage from './pages/Vehicle/VehicleManage';
import SnsLoginRedirect from './pages/Auth/SnsLoginRedirect';
import SnsLogoutRedirect from './pages/Auth/SnsLogoutRedirect';


function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/board' element={<BoardList/>}/>
      <Route path='/board/detail' element={<BoardDetail/>}/>
      <Route path='/board/write' element={<BoardWrite/>}/>
      <Route path='/member/reg' element={<MemberReg/>}/>
      <Route path='/vehicle' element={<VehicleInfo/>}/>
      <Route path='/vehicle/manage' element={<VehicleManage/>}/>
      <Route path='/snsLoginRedirect' element={<SnsLoginRedirect/>}/>
      <Route path='/snsLogoutRedirect' element={<SnsLogoutRedirect/>}/>

    </Routes>
  );
}

export default App;
