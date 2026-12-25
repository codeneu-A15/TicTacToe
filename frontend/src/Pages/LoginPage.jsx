import { useId, useState } from "react";
import { Form, Link, useActionData } from "react-router-dom";
import AuthBgPattern from "../assets/AuthBgPattern";
import BrandLogo from "../assets/BrandLogo";
import PasswordEyeIcon from "../assets/PasswordEyeIcon";
import "./Login.css";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const actionData = useActionData();
    const headingId = useId();
    const usernameId = useId();
    const passwordId = useId();

    return (
        <main className="arcade-page arcade-page--centered">
            <AuthBgPattern />

            <div className="auth-stage">
                <div className="brand-wrap">
                    <div className="arcade-brand-badge">
                        <BrandLogo className="brand-logo" size={44} />
                        <p className="arcade-brand-text brand-title">TicTacToe</p>
                    </div>
                </div>

                <section className="arcade-card" aria-labelledby={headingId}>
                    <div className="auth-header">
                        <h1 id={headingId} className="top-text">
                            Welcome Back!
                        </h1>
                        <p className="sub-text">Login to your account</p>
                    </div>

                    <Form method="post" className="login-form">
                        <div className="field-group">
                            <label htmlFor={usernameId} className="sr-only">
                                Username
                            </label>
                            <input
                                id={usernameId}
                                name="username"
                                type="text"
                                autoComplete="username"
                                autoCorrect="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                enterKeyHint="next"
                                placeholder="Enter your username"
                                required
                                className="arcade-input"
                            />
                        </div>

                        <div className="field-group">
                            <label htmlFor={passwordId} className="sr-only">
                                Password
                            </label>
                            <div className="password-wrapper">
                                <input
                                    id={passwordId}
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    enterKeyHint="done"
                                    placeholder="Enter your password"
                                    required
                                    className="arcade-input input-field--password"
                                />
                                <button
                                    type="button"
                                    className="toggle-password-btn"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    aria-pressed={showPassword}
                                    onClick={() => setShowPassword((prev) => !prev)}
                                >
                                    <PasswordEyeIcon visible={showPassword} />
                                </button>
                            </div>
                        </div>
                        {actionData?.error && (
                            <p role="alert" className="auth-error">
                                {actionData.error}
                            </p>
                        )}
                        <button type="submit" className="arcade-btn login-btn">
                            Login
                        </button>
                    </Form>

                    <div className="auth-footer">
                        <p className="auth-footer-text">
                            Don&apos;t have an account?{" "}
                            <Link to="/signup" className="auth-link">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
