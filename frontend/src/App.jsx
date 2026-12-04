import {
  Route,
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
} from 'react-router-dom'

import Layout from './utils/Layout'
import Login from './Pages/LoginPage'
import Dashboard from './Pages/Dashboard'
import Arena from './Pages/Arena'
import Lobby from './Pages/Lobby'
import ForgotPassword from './Pages/ForgotPassword'
import SignUp from './Pages/Signup'
import ProtectedRoutes from './Pages/ProtectedRoutes'
import { loginAction, createUserAction , fetchFunc} from './api'
import ErrorPage from './Pages/Error'



const option = {
   headers : {'Content-Type' : 'application/json'}
}

const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout />} errorElement={<ErrorPage/>}>
      <Route
        index
        action={loginAction}
        element={<Login />}
      />
      <Route
        path='signup'
        action={createUserAction}
        element={<SignUp />}
      />
      <Route
        path='forgot_password'
        element={<ForgotPassword />}
      />

      <Route 
      element={<ProtectedRoutes />}
      loader={() => fetchFunc("/auth/verify_token")}>

          <Route
            path="user"
            loader={() => fetchFunc("/u/dashboard" , option)}
            element={<Dashboard />}/>

        
        <Route
          path="arena/:matchId"
          //  loader={playLoader}
          element={<Arena />}/>

        <Route
          path="lobby"
          // loader={matchLoader}
          element={<Lobby />}/>

      </Route>

    </Route>
  ))


export default function App() {
  return (
    <RouterProvider router={router} />
  )
}
