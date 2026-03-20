import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter } from 'react-router-dom'
import HomePage from "./pages/HomePage.jsx"
import Protected from "./components/AuthLayout.jsx"
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import AllPostsPage from "./pages/AllPostsPage.jsx"
import AddPostPage from './pages/AddPostPage.jsx'
import EditPostPage from './pages/EditPostPage.jsx'
import PostPage from './pages/PostPage.jsx'
import { RouterProvider } from 'react-router-dom'


const router = createBrowserRouter([
  {
    path : "/" ,
    element : <App/> ,
    children : [
      {
        path : "/" ,
        element : <HomePage/>
      } ,

      {
        path : "/login" ,
        element : (
          <Protected authentication={false}>
            <LoginPage/>
          </Protected>
        )
      },

      {
        path : "/signup" ,
        element : (
          <Protected authentication={false}>
            <SignupPage/>
          </Protected>
        )
      } ,

      {
        path : "/all-posts" ,
        element : (
          <Protected authentication={true}>
            <AllPostsPage/>
          </Protected>
        )
      } ,

      {
        path : "/add-post" ,
        element : (
          <Protected authentication={true}>
            {" "}
            <AddPostPage/>
          </Protected>
        )
      } ,

      {
        path : "/edit-post/:slug" ,
        element : (
          <Protected authentication>
            {" "}
            <EditPostPage/>
          </Protected>
        )
      } ,

      {
        path : "/post/:slug" ,
        element : <PostPage/>
      }

    ]
  }
])


createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
)
