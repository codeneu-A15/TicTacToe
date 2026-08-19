import {
    Route,
    createBrowserRouter,
    RouterProvider,
    createRoutesFromElements,
} from 'react-router-dom'

import Layout from './utils/Layout'
import LoginPage from './Pages/LoginPage'
import Dashboard from './Pages/Dashboard'
import Play from './Pages/Play'
import Match from './Pages/Match'
import ForgotPassword from './Pages/ForgotPassword'
import SignUp from './Pages/Signup'



export default function App()
{
  
  const router = createBrowserRouter(createRoutesFromElements(
           <Route path='/' element={<Layout />}>
            <Route
             index
             element={<LoginPage />} 
            />
            <Route
             path='signup'
             element={<SignUp />} 
            />
            <Route 
            path='forgot_password'
            element={<ForgotPassword/>}
            />
            <Route 
            path='dashboard'
             element={<Dashboard />} 
            />
            <Route 
            path='match'
             element={<Match />} 
            />
            <Route
             path='play'
             element={<Play />} 
            />
            </Route>
  ))

  return(
   <RouterProvider router={router} />
  )
}
