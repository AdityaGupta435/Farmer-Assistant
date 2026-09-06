import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import { loginUser } from "../../services/api/api";
import { saveAuthSession } from "../../services/storage/authStorage";

import "./Login.css";


function Login() {

    const navigate = useNavigate();

    const {
        language,
        setLanguage,
        t
    } = useLanguage();


    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const handleLogin = async (event) => {

        event.preventDefault();

        setError("");


        if (!phone || !password) {

            setError(
                language === "hi"
                    ? "मोबाइल नंबर और पासवर्ड भरें।"
                    : "Enter mobile number and password."
            );

            return;
        }


        try {

            setLoading(true);


            const result =
                await loginUser(
                    phone,
                    password
                );


            if (
                !result.success ||
                !result.data
            ) {

                throw new Error(
                    result.message ||
                    "Login failed"
                );

            }


            /*
             * JWT + farmer information
             * browser mein securely session
             * ke liye save kar rahe hain.
             */

            saveAuthSession(
                result.data
            );


            /*
             * Successful login ke baad
             * dashboard par jao.
             */

            navigate("/dashboard");


        } catch (error) {

            console.error(
                "Login error:",
                error
            );


            setError(
                error.message ||
                (
                    language === "hi"
                        ? "लॉगिन नहीं हो सका।"
                        : "Unable to login."
                )
            );


        } finally {

            setLoading(false);

        }
    };


    return (

        <main className="login-page">

            <section className="login-card">

                <div className="login-header">

                    <div className="login-icon">
                        🌾
                    </div>


                    <h1>
                        {t("appName")}
                    </h1>


                    <p>
                        {t("appTagline")}
                    </p>

                </div>


                <div className="language-switcher">

                    <button
                        type="button"
                        className={
                            language === "hi"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setLanguage("hi")
                        }
                    >
                        हिंदी
                    </button>


                    <button
                        type="button"
                        className={
                            language === "en"
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setLanguage("en")
                        }
                    >
                        English
                    </button>

                </div>


                <form
                    onSubmit={handleLogin}
                    className="login-form"
                >

                    <div className="form-group">

                        <label htmlFor="phone">
                            {language === "hi"
                                ? "मोबाइल नंबर"
                                : "Mobile Number"}
                        </label>


                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(event) =>
                                setPhone(
                                    event.target.value
                                )
                            }
                            placeholder={
                                language === "hi"
                                    ? "मोबाइल नंबर दर्ज करें"
                                    : "Enter mobile number"
                            }
                            autoComplete="tel"
                            inputMode="numeric"
                        />

                    </div>


                    <div className="form-group">

                        <label htmlFor="password">
                            {language === "hi"
                                ? "पासवर्ड"
                                : "Password"}
                        </label>


                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value
                                )
                            }
                            placeholder={
                                language === "hi"
                                    ? "पासवर्ड दर्ज करें"
                                    : "Enter password"
                            }
                            autoComplete="current-password"
                        />

                    </div>


                    {error && (

                        <div className="login-error">
                            ⚠️ {error}
                        </div>

                    )}


                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >

                        {loading
                            ? (
                                language === "hi"
                                    ? "लॉगिन हो रहा है..."
                                    : "Logging in..."
                            )
                            : (
                                language === "hi"
                                    ? "लॉगिन करें"
                                    : "Login"
                            )}

                    </button>

                </form>

            </section>

        </main>
    );
}


export default Login;