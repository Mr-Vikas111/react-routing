import { useNavigate } from "react-router-dom"

export const Dashboard = () => {
  let navigate = useNavigate();
  let data = {
    'st':"this is logout page"
  }
  return (
    <>    <div>dashboard</div>
     <button onClick={() =>{
                    navigate("/logout",{state:data})
                }}>Logout</button>
    </>

  )
}
