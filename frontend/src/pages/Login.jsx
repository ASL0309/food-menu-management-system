import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../index.css";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            await login(username, password);
            navigate("/menu");
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();

            setMessage(resMessage);
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
            <div className="card" style={{ width: "100%", maxWidth: "400px" }}>
                <h2 className="text-center" style={{ marginBottom: "2rem" }}>Welcome Back</h2>

                <form onSubmit={handleLogin}>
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
                        />
                    </div>

                    <div className="form-group">
                        <button className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
                            {loading ? (
                                <span>Loading...</span>
                            ) : (
                                <span>Login</span>
                            )}
                        </button>
                    </div>

                    {message && (
                        <div className="form-group">
                            <div className="alert alert-danger" role="alert" style={{ color: "var(--danger-color)", textAlign: "center" }}>
                                {message}
                            </div>
                        </div>
                    )}

                    <div className="text-center mt-3">
                        <span style={{ color: "var(--text-muted)" }}>Don't have an account? </span>
                        <Link to="/register">Sign Up</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
