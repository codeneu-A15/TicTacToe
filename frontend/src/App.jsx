import {
  Route,
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
} from 'react-router-dom'

import Layout from './utils/Layout'
import LoginPage from './Pages/LoginPage'
import Dashboard from './Pages/Dashboard'
import Arena from './Pages/Arena'
import Lobby from './Pages/Lobby'
import ForgotPassword from './Pages/ForgotPassword'
import SignUpPage from './Pages/Signup'
import ProtectedRoutes from './Pages/ProtectedRoutes'
import LeaderBoard from './Pages/LeaderBoard'
import { loginAction, createUserAction } from './api'
import UserLayout from './utils/UserLayout'
import History from './Pages/History'


const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route
        index
        action={loginAction}
        element={<LoginPage />}
      />
      <Route
        path='signup'
        action={createUserAction}
        element={<SignUpPage />}
      />
      <Route
        path='forgot_password'
        element={<ForgotPassword />}
      />

      <Route element={<ProtectedRoutes />}>
        <Route path="u"element={<UserLayout/>}>
          <Route
            path="dashboard"
            // loader={dashboardLoader}
            element={<Dashboard />}/>

          <Route
            path="history"
            //  loader={playLoader}
            element={<History />}/>
          <Route
            path="leaderboard"
            //  loader={playLoader}
            element={<LeaderBoard />}/>
        </Route>

        <Route
          path="arena"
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
