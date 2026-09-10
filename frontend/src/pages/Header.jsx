import { useState } from 'react'
import {Menu , LogOut , User, Search ,Bell , BookOpen, Home, LayoutDashboard, BrainCircuit, Code ,ArrowRight, Code2} from 'lucide-react'
import {useSelector , useDispatch } from 'react-redux'
import {useNavigate ,NavLink, Navigate, Link ,Outlet} from 'react-router'
import { logoutUser } from '../AuthSlice'
import NavList from '../components/NavList'

const SearchBar = () => {

  const [query,setQuery] = useState("")

  const handleSearch = (e) => {
    setQuery(e.target.value)
  }

  return (
    <div className="relative ">

      <Search
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-(--primary-color)"
      />

      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search problems..."
        className="bg-(--bg-card3) border border-(--base-border) text-(--text-muted) pl-9 pr-3 py-2 rounded-xl outline-none focus:border-(--primary-color) w-50 transition shadow-md "
      />

    </div>
  )
}

const Profile = ()=>{
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const avatar = user?.firstName?.charAt(0).toUpperCase()

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  return(
     <div className="dropdown dropdown-end">

        <div
          tabIndex={0}
          className="cursor-pointer avatar placeholder"
        >

          <div
            className="bg-linear-to-b from-zinc-800 via-black to-zinc-800 text-(--text-title) text-2xl w-8 md:w-12 rounded-full ring-1 ring-(--primary-color) font-bold flex items-center justify-center hover:scale-105 transition shadow-lg">
            {avatar}
          </div>

        </div>

        <ul className="dropdown-content menu bg-(--bg-card1) text-(--text-heading)
        rounded-xl w-56 p-3 shadow-xl ">

          <div className="px-2 pb-2 border-b border-(--base-border)">
            <p className="font-semibold">{user?.firstName}</p>
            <p className="text-sm text-(--text-body)">{user?.emailId}</p>
          </div>

          <li>
            <a className="flex gap-2 items-center">
              <User size={16}/>
              Profile
            </a>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="flex gap-2 items-center text-red-400 hover:bg-[#3A2A21]"
            >
              <LogOut size={16}/>
              Logout
            </button>
          </li>

        </ul>

      </div>
  )
}

const GetGreeting = () => {
    const { user } = useSelector((state) => state.auth)

    const Greet=()=>{
     const hour = new Date().getHours()
       if (hour < 12) return 'Good Morning'
       if (hour < 17) return 'Good Afternoon'
     return 'Good Evening'
    }
  
    return(
      <div className=" w-full text-xl bg-(--bg-card3) py-1 text-center rounded-2xl font-semibold text-(--text-heading)">
        <div>
         {Greet()},
        </div>
          
        <span className="text-(--primary-color)">
          {user?.firstName}
        </span>

      </div>
    )

    
}

const SideBar = ()=>{
  return(  
       <div className=' md:hidden block'>
        <div className="drawer w-10">

        <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content">

          <label
            htmlFor="my-drawer-1"
            className="btn bg-(--bg-card3) text-(--text-body) rounded-xl border-none shadow-md">
            <Menu strokeWidth={2}/>
          </label>

        </div>

        <div className="drawer-side">

          <label htmlFor="my-drawer-1" className="drawer-overlay"></label>

          <ul className="menu bg-(--bg-main) text-(--body) h-full w-60 py-4 space-y-2">
            <h1><GetGreeting/></h1>

            <div className=' border-t-2 border-(--base-border) mt-2 py-5 px-3'>
              <NavList/>
            </div>
           
          </ul>

        </div>

      </div>
       </div>
      
      )
}

const Logo = ()=>{
  return(
    <Link to={'/'}>
    <div className=' m-0 md:block hidden'>
         <h1 className='text-2xl flex items-center gap-2 px-4 py-1  rounded-2xl glow-text'>
          CodeWithCoffee <span className='mt-1.5 '><Code2/></span>
         </h1>

    </div></Link>
    
  )
}

const Header = () => {
 return (
    <div className=' w-full flex backdrop-blur-2xl justify-between items-center fixed z-100 mt-0 md:py-4 py-2 px-4 shadow-2xl md:grid grid-cols-6'>

     <div className=' col-span-1'>
      <SideBar/>
      <Logo/>
     </div>

     <div className=' mx-auto md:block hidden col-span-4'>
             <NavList/>
     </div>

     <div className='flex gap-4 items-center justify-end-safe mx-2 col-span-1'>
      <Bell/>
      <Profile/>
     </div>

    </div>  
 )
  
}


export default Header 

