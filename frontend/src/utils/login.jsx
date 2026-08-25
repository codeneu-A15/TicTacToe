import { Link, Form} from "react-router-dom"
import './Login.css'

export default function Login() {


    return (
        <div className={"login-box"}>



            <h2 className={"top-text"}>Welcome Back!<br /> Login to your account</h2>

            <Form method="post" className={"login-form"}>
                <input
                    name="username"
                    placeholder="Enter your username"
                    type="text"
                    className={"input-field"} />

                <input
                    name="password"
                    placeholder="Enter your password"
                    type={"password"}
                    className={"input-field"} />

                <button type="submit" className={"login-btn"}>Login</button>
            </Form>

            <Link to="forgot_password">Forgot Password?</Link>
            <p className="auth-footer">Doesn't have an account?<Link to="/signup">Sign up</Link></p>



        </div>

    )
}