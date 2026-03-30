import React from 'react'
import { Route,Routes , Navigate} from 'react-router'
import Homepage from './pages/Homepage'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { checkAuth } from './AuthSlice.js'
import { useDispatch , useSelector } from 'react-redux'
import { useEffect } from 'react'
import Loading from './pages/Loading.jsx'
import Practice from './pages/Practice.jsx'
import Header from './pages/Header.jsx'
import DashBoard from './pages/DashBoard.jsx'
import Notes from './pages/Notes.jsx'
import AskAi from './pages/AskAi.jsx'
import AdminPannel from './pages/AdminPannel.jsx'



const App = () => {
//check karna ki user pahle se login hai ya nahhi 

const {isAuthenticated , loading , user} = useSelector((state)=>state.auth)
const dispatch = useDispatch()
const role = user?.role;


useEffect(()=>{
  dispatch(checkAuth())
},[isAuthenticated])

  if (loading) return <Loading />
  if(role=='admin'){
    return(
       <Routes>
      <Route path='/' element={isAuthenticated ? <Header /> : <Navigate to='/signup' />}> 
          <Route path='' element={<AdminPannel />} />
          <Route path='practice' element={<Practice />} />
          <Route path='dashboard' element={<DashBoard />} />
          <Route path='notes' element={<Notes />} />
          <Route path='askai' element={<AskAi />} />
      </Route>
    

    <Route path='/Login' element={isAuthenticated?<Navigate to={'/'}/>:<Login></Login>}></Route>
    <Route path='/Signup' element={isAuthenticated?<Navigate to={"/"}/>:<Signup></Signup>}></Route>
   </Routes>
    );
  }
  return (
   <Routes>
      <Route path='/' element={isAuthenticated ? <Header /> : <Navigate to='/signup' />}> 
          <Route path='' element={<Homepage />} />
          <Route path='practice' element={<Practice />} />
          <Route path='dashboard' element={<DashBoard />} />
          <Route path='notes' element={<Notes />} />
          <Route path='askai' element={<AskAi />} />
      </Route>
    

    <Route path='/Login' element={isAuthenticated?<Navigate to={'/'}/>:<Login></Login>}></Route>
    <Route path='/Signup' element={isAuthenticated?<Navigate to={"/"}/>:<Signup></Signup>}></Route>
   </Routes>
  )
} 

export default App
