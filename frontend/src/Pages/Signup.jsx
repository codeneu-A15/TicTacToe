import { Link , Form } from "react-router-dom"
import './Login.css'


export default function Signup()
{
    return(
        <div className={"login-box"}>

            <h2 className={"top-text"}>Create your account</h2>
            <Form method="post" className={"login-form"}>
               <input
                   name="username"
                   placeholder= "Enter your username"
                   type="text"
                   className={"input-field"}/>

                <input
                   name="email"
                   placeholder="Enter email"
                   type="email"
                   className={"input-field"}/>

               <input
                   name="password"
                   placeholder="Enter your password"
                   type="password"
                   className={"input-field"}/>

                <button type="submit" className={"login-btn"}>SignUp</button>
           </Form>       

       <p className="auth-footer">Already  have an account?<Link to="/">Login</Link></p>

        </div>

    )
}