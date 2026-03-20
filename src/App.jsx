import { useEffect, useState } from "react"
import { useDispatch } from "react-redux";
import authServiceInstance from "./AppwriteServices/authService";
import { login, logout } from "./store/AuthSlice";
import Header from "./components/Header"
import Footer from "./components/Footer"
import {Outlet} from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {

  const [loading , setLoading] = useState(true);
  const dispatch = useDispatch()

  useEffect(() => {

    authServiceInstance.getCurrentUser()

    .then((userData)=>{
      console.log("userData: " , userData)
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })

    .finally(()=>{
        setLoading(false)
    })
    
  }, [])
  

  return loading ? null : (
      <div className="min-h-screen flex flex-wrap content-between">
        <div className="w-full block">
          <Header/>
          <main>
            <Outlet/>
          </main>
          <Footer/>
        </div>
      </div>
  )
  
}

export default App
