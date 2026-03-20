import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux';

function Protected({children , authentication = true}) {

    const navigate = useNavigate();
    const authStatusFromStore = useSelector((state) => {
      console.log("state of useSelector:", state);
      return state.auth.status;
    });

    useEffect(()=>{
        if(authentication && authStatusFromStore !== authentication){
            navigate("/login")
        }
        else if(!authentication && authStatusFromStore !== authentication){
            navigate("/")
        }


    } , [authStatusFromStore , navigate , authentication])


  return <>{children}</>  
}

export default Protected
