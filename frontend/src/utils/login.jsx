import { Link , Form , useLocation} from "react-router-dom"
import './Login.css'

export default function Login()
{

    const location = useLocation()

    const onLoginPage = location.pathname === '/'

    return(
        <div className={"login-box"}>

            {
               onLoginPage ? 
                (<h2 className={"top-text"}>Welcome Back!<br /> Login to your account</h2>) :
                 (<h2 className={"top-text"}>Create your account</h2>)
            }
            <Form method="post" className={"login-form"}>
               <input
                   name="Username"
                   placeholder= "Enter your username"
                   type="text"
                   className={"input-field"}/>

               <input
                   name="password"
                   placeholder="Enter your password"
                   type={"password"}
                   className={"input-field"}/>

                <button className={"login-btn"}>{onLoginPage ? "Login" : "SignUp"}</button>
           </Form>
  
       {onLoginPage ?  
       (<>
       <Link to="forgot_password">Forgot Password?</Link>
        <p className="auth-footer">Doesn't have an account?<Link to="/signup">Sign up</Link></p>
       </>    
    ):
       (<p className="auth-footer">Already  have an account?<Link to="/">Login</Link></p>)
    }



        </div>

    )
}