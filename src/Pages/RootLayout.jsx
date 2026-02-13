import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import Snowfall from "react-snowfall";


export default function RootLayout(){
    return(
        <> 
        <Navbar></Navbar>
          <Snowfall color="#ffffff" snowflakeCount={200}/>
        <Outlet></Outlet>
      
        </>
    )
}