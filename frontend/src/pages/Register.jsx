import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [successful, setSuccessful] = useState(false);
    const [message, setMessage] = useState("");

    const { register } = useContext(AuthContext);

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setSuccessful(false);

        try {
            await register(username, password);
            setSuccessful(true);
            setMessage("Registration successful! You can now login.");
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();

            setMessage(resMessage);
            setSuccessful(false);
        }
    };

    return (
        <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
            <div className="card" style={{ width: "100%", maxWidth: "400px" }}>
                <h2 className="text-center" style={{ marginBottom: "2rem" }}>Create Account</h2>

                <form onSubmit={handleRegister}>
                    {!successful && (
                        <div>
                            <div className="form-group">
                                <label htmlFor="username">Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength="6"
                                />
                            </div>

                            <div className="form-group">
                                <button className="btn btn-primary" style={{ width: "100%" }}>Sign Up</button>
                            </div>
                        </div>
                    )}

                    {message && (
                        <div className="form-group">
                            <div
                                className={successful ? "alert alert-success" : "alert alert-danger"}
                                style={{ color: successful ? "var(--success-color)" : "var(--danger-color)", textAlign: "center" }}
                                role="alert"
                            >
                                {message}
                            </div>
                            {successful && (
                                <div className="text-center mt-3">
                                    <Link to="/login" className="btn btn-primary">Go to Login</Link>
                                </div>
                            )}
                        </div>
                    )}

                    {!successful && (
                        <div className="text-center mt-3">
                            <span style={{ color: "var(--text-muted)" }}>Already have an account? </span>
                            <Link to="/login">Login</Link>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Register;
