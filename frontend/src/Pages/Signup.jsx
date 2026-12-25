import { useId, useState } from "react";
import { Form, Link, useActionData } from "react-router-dom";
import AuthBgPattern from "../assets/AuthBgPattern";
import BrandLogo from "../assets/BrandLogo";
import PasswordEyeIcon from "../assets/PasswordEyeIcon";
import "./Login.css";

export default function Signup() {
    const [showPassword, setShowPassword] = useState(false);
    const actionData = useActionData();
    const usernameId = useId();
    const emailId = useId();
    const passwordId = useId();

    return (
        <main className="arcade-page arcade-page--centered">
            <AuthBgPattern />

            <div className="auth-stage">
                <div className="brand-wrap">
                    <div className="arcade-brand-badge">
                        <BrandLogo className="brand-logo" size={44} />
                        <h1 className="arcade-brand-text brand-title">TicTacToe</h1>
                    </div>
                </div>

                <article className="arcade-card">
                    <header className="auth-header">
                        <h2 className="top-text">Create your account</h2>
                    </header>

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
                            <label htmlFor={emailId} className="sr-only">
                                Email
                            </label>
                            <input
                                id={emailId}
                                name="email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                autoCorrect="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                enterKeyHint="next"
                                placeholder="Enter email"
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
                                    autoComplete="new-password"
                                    enterKeyHint="done"
                                    placeholder="Enter your password"
                                    required
                                    className="arcade-input input-field--password"
                                />
                                <button
                                    type="button"
                                    className="toggle-password-btn"
                                    aria-pressed={showPassword}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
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
                            SignUp
                        </button>
                    </Form>

                    <footer className="auth-footer">
                        <p className="auth-footer-text">
                            Already have an account?
                            <Link to="/" className="auth-link">
                                Login
                            </Link>
                        </p>
                    </footer>
                </article>
            </div>
        </main>
    );
}
