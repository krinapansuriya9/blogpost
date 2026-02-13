import './App.css'
import { RouterProvider } from "react-router-dom";
import { routes } from "./Components/Router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Confirmation from './Components/Confirmation';


function App() {
  return (
    <>
    
      <RouterProvider router={routes} />
      <ToastContainer />
     {/* <Confirmation
  title="Delete Post?"
  description="Are you sure you want to delete this post?"
/> */}

 
    </>
  );
}

export default App;
