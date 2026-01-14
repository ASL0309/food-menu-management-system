import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
    const { currentUser, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={{
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            padding: "1rem 2rem",
            position: "sticky",
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 0 }}>
                <Link to="/menu" style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>
                    FoodMenu
                </Link>

                <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                    <Link to="/menu" style={{ color: "white" }}>Menu</Link>

                    {currentUser ? (
                        <>
                            <Link to="/add-menu" style={{ color: "white" }}>Add Item</Link>
                            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                                <span style={{ color: "var(--text-muted)" }}>{currentUser.username}</span>
                                <button onClick={handleLogout} className="btn" style={{ padding: "0.5rem 1rem", border: "1px solid var(--primary-color)", background: "transparent", color: "var(--primary-color)" }}>
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: "flex", gap: "1rem" }}>
                            <Link to="/login" style={{ color: "white" }}>Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: "0.5rem 1rem" }}>Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
