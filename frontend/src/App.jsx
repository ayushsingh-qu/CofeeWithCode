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
import CodeEditor from './pages/CodeEditor.jsx'
import Layout from './pages/Layout.jsx'
import NotesPage from './pages/NotesPage.jsx'
import Profile from './pages/Profile.jsx'




const App = () => {
//check karna ki user pahle se login hai ya nahhi 

const {isAuthenticated , loading , user} = useSelector((state)=>state.auth)
const dispatch = useDispatch()
const role = user?.role;


useEffect(()=>{
  dispatch(checkAuth())
},[isAuthenticated])

  if (loading) return <Loading />
  
    return(
      <Routes>
  <Route path='/' element={isAuthenticated ? <Layout/> : <Navigate to='/signup' />}> 
    
    <Route path='' element={role === 'admin' ? <AdminPannel /> : <Homepage />} />
    <Route path='practice' element={<Practice />} /> 
    <Route path='dashboard' element={<DashBoard />} />
    <Route path='learn' element={<Notes />} />
    <Route path='profile' element={<Profile />} />
  
  </Route>
  <Route path='/askai' element={isAuthenticated?<AskAi />:<Navigate to={'/signup'}/> } />
  <Route path='/practice/:id' element={isAuthenticated?<CodeEditor />:<Navigate to={'/signup'}/> } />
  <Route path='/notes/:id' element={isAuthenticated?<NotesPage />:<Navigate to={'/signup'}/> } />


  <Route path='/login' element={isAuthenticated ? <Navigate to='/' /> : <Login />} />
  <Route path='/signup' element={isAuthenticated ? <Navigate to='/' /> : <Signup />} />
</Routes>
    );
  
 
} 

export default App
