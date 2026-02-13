import { createBrowserRouter } from "react-router-dom";
import Homepage from "../Pages/Homepage";
import { CreatePost } from "../Pages/CreatePost";
import Login from "../Pages/Login2"; // Imported from Pages folder
import Logout from "./Logout";       // In the same Components folder
import PostDetails from "./PostDetails";
import AuthGuard from "../guard/AuthGuard";
import NotFound from "./NotFound";
import ExplorePosts from "./ExplorePosts";
import User from "./User";

export const routes = createBrowserRouter([
  {
    // FIX: Changed from "/login" to "/login2" to match your URL
    path: "/login2", 
    element: <Login />
  },
  {
    path: "/logout",
    element: <Logout />
  },
  {
    path: '/', 
    element: <AuthGuard />, 
    children: [
      {
        index: true, // This handles the base "/" path
        element: <Homepage />
      },
      {
        path: "homepage",
        element: <Homepage />
      },
      {
        path: "createpost",
        element: <CreatePost />
      },
      {
        path: "user", // Recommended lowercase for URLs
        element: <User />
      },
      {
        path: "post/:postid",
        element: <PostDetails />
      }
    ]
  },
  {
    path: "/explore-posts", // Added leading slash and lowercase convention
    element: <ExplorePosts />
  },
  {
    path: "*",
    element: <NotFound />
  }
]);