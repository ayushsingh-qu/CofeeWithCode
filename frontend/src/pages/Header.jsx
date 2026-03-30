import { useState } from 'react'
import {Menu , LogOut , User, Search ,Bell , BookOpen, Home, LayoutDashboard, BrainCircuit, Code ,ArrowRight} from 'lucide-react'
import {useSelector , useDispatch } from 'react-redux'
import {useNavigate ,NavLink, Navigate, Link ,Outlet} from 'react-router'
import { logoutUser } from '../AuthSlice'
import Footer from './Footer'

const NavList = () => {

  const items = [
    { name: "Practice", path: "/practice", icon: Code },
    { name: "Notes", path: "/notes", icon: BookOpen },
    { name: "Home", path: "/", icon: Home },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "AskAI", path: "/askai", icon: BrainCircuit }
  ]

  return (
    <ul className="flex justify-center gap-8 lg:w-[60%] w-full mx-auto mt-0
   bg-(--bg-head) border border-[#3A2A21]
    rounded-b-3xl h-10 items-center shadow-lg text-[#F5EDE6]">

      {items.map((item, i) => {

        const Icon = item.icon
       

        return (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `relative flex items-center gap-2 cursor-pointer font-medium tracking-wide
              transition group hover:text-(--sc) hover:border-b-(--sc) hover:bg-[#3A2A21]/40 px-2 py-1 rounded-md
              ${isActive ? "text-(--sc)" : ""}
              after:absolute after:left-0 after:-bottom-1 after:h-0.5
              after:bg-(--sc) after:transition-all after:duration-300
              ${isActive ? "after:w-full" : "after:w-0 group-hover:after:w-full"}`
            }
          >
            <Icon
              size={18}
              className="transition group-hover:text-(--sc)"
            />

            {item.name}

          </NavLink>
        )
      })}
    </ul>
  )
}

const SearchBar = () => {

  const [query,setQuery] = useState("")

  const handleSearch = (e) => {
    setQuery(e.target.value)
  }

  return (
    <div className="relative">

      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9B8A6]"
      />

      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search problems..."
        className="bg-[#2A1F18] border border-[#3A2A21]
        text-[#F5EDE6] pl-9 pr-3 py-2
        rounded-xl outline-none
        focus:border-[#E67A2E]
        w-64 transition shadow-md"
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
            className="bg-(--pc)
            text-black w-10 rounded-full
            ring ring-[#3A2A21] ring-offset-2
            font-bold flex items-center justify-center
            hover:scale-105 transition shadow-lg"
          >
            {avatar}
          </div>

        </div>

        <ul className="dropdown-content menu bg-[#2A1F18] text-[#F5EDE6]
        rounded-xl w-56 p-3 shadow-xl border border-[#3A2A21]">

          <div className="px-2 pb-2 border-b border-[#3A2A21]">
            <p className="font-semibold">{user?.firstName}</p>
            <p className="text-sm text-[#C9B8A6]">{user?.emailId}</p>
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
      <div className="flex-1 text-start text-2xl font-semibold text-[#F5EDE6] md:block hidden ml-5">

        {Greet()},  
        <span className="text-[#E67A2E] ml-1">
          {user?.firstName}
        </span>

      </div>
    )

    
}

const SideBar = ()=>{
  return(  <div className="drawer w-10">

        <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content">

          <label
            htmlFor="my-drawer-1"
            className="btn bg-[#2A1F18] hover:bg-[#3A2A21]
            text-[#F5EDE6] rounded-xl border-none shadow-md"
          >
            <Menu strokeWidth={3}/>
          </label>

        </div>

        <div className="drawer-side">

          <label htmlFor="my-drawer-1" className="drawer-overlay"></label>

          <ul className="menu bg-[#1A1410] text-[#F5EDE6] min-h-full w-60 p-4 space-y-2">

            <li className="hover:bg-[#2A1F18] rounded-lg">Practice</li>
            <li className="hover:bg-[#2A1F18] rounded-lg">Notes</li>
            <li className="hover:bg-[#2A1F18] rounded-lg">Dashboard</li>

          </ul>

        </div>

      </div>)
}

const Logo = ()=>{
  return(
    <Link to={'/'}>
    <div className=' h-12 w-30 m-0 md:block hidden'>
      <img 
        src="/logo2.png" 
        alt="logo"
        className=' m-0 p-1 h-12 w-30 bg-(--pc)/50 rounded-2xl cursor-pointer'

         />

    </div></Link>
    
  )
}



const Header = () => {

  return (
    <>  
    <div className=' fixed w-full m-0 p-0 z-100'>
    <div className=" flex h-15 w-full justify-center items-center backdrop-blur-2xl border-b border-[#3A2A21]  shadow-md px-4">
     <Logo/>
     <GetGreeting/>
  <div className="flex items-center gap-4">
     <SearchBar/>
     <Bell/>
     <Profile/>
  </div>
    </div>

    <div className=' flex mt-0 mx-auto lg:w-[90%]'>   
          <NavList/>
    </div>
    
     
   
  </div>
   <div className=' lg:w-[90%] items-center pt-30 mx-auto'>
     <Outlet/>
   </div>
  <Footer/>
    </>
  )
}


export default Header
