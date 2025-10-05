import { useNavigate,useLocation } from "react-router-dom"

export const Logout = () => {
    let navigate = useNavigate();
    let location = useLocation();
    return (
        <>
                <div>Logout</div>
                <h4>{location.state.st}</h4>
                <button onClick={() =>{
                    navigate("/login")
                }}>Login</button>
        </>
    )
}