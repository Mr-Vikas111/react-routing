import { BrowserRouter, Navigate, Route,Routes } from "react-router-dom";
import { Home } from "./components/pages/Home";
import { About } from "./components/pages/about";
import { Contact } from "./components/pages/contact";
import { Navbar } from "./components/pages/Navbar";
import { Post } from "./components/pages/Post";
import { Dashboard } from "./components/pages/dashboard";
import { Login } from "./components/pages/login";
import {Logout} from "./components/pages/logout";

function App() {

  let isLogged = true;
  let data = {
    'st':"User Not Logged In"
  }

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
        {/* <Route path="/" element={<h1>Hello React Router</h1>} /> */}
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/posts/:category" element={<Post/>}/>
        
        <Route path="/posts/:category/:id" element={<Post/>}/>
        <Route path="*" element={<h1>Error 404 Page Not Found</h1>}/>


        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />

        {/* <Route path="/dashboard" element={ isLogged ? <Dashboard/>:<Navigate to="/login" replace/>} /> */}
        <Route path="/dashboard" element={ isLogged ? <Dashboard/>:<Navigate to="/login" replace/>} />
        
        
        {/* USE LOCATION */}
        {/* <Route path="/dashboard" element={ isLogged ? <Dashboard/>:<Navigate to="/login" replace state={data}/>} /> */}

        {/* USE-NEVIGATE */}
        <Route path="/logout" element={<Logout/>} />


    </Routes>
    </BrowserRouter>
    </>
  );
} 

export default App;
