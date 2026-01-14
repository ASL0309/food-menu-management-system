import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import MenuService from "../services/menu.service";
import { AuthContext } from "../context/AuthContext";

const MenuCard = ({ menu, onDelete }) => {
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            try {
                await MenuService.deleteMenu(menu.id);
                onDelete(menu.id);
            } catch (error) {
                console.error("Failed to delete menu", error);
                alert("Failed to delete menu item.");
            }
        }
    };

    const imageUrl = menu.imageUrl
        ? `http://localhost:8080/uploads/${menu.imageUrl}`
        : "https://via.placeholder.com/300x200?text=No+Image";

    return (
        <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                    src={imageUrl}
                    alt={menu.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "0.3s" }}
                    onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
                />
            </div>
            <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.25rem" }}>{menu.name}</h3>
                    <span style={{
                        background: "var(--primary-color)",
                        color: "black",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "4px",
                        fontWeight: "bold"
                    }}>
                        ${menu.price.toFixed(2)}
                    </span>
                </div>
                <p style={{ color: "var(--text-muted)", marginBottom: "1rem", flex: 1 }}>{menu.description}</p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                    <span style={{ fontSize: "0.875rem", color: "var(--text-muted)", border: "1px solid rgba(255,255,255,0.2)", padding: "2px 8px", borderRadius: "12px" }}>
                        {menu.category}
                    </span>

                    {currentUser && (
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button
                                onClick={() => navigate(`/menu/edit/${menu.id}`)}
                                className="btn"
                                style={{
                                    background: "rgba(255, 193, 7, 0.1)",
                                    color: "#ffc107",
                                    padding: "0.4rem 0.8rem",
                                    fontSize: "0.875rem"
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                className="btn"
                                style={{
                                    background: "rgba(231, 29, 54, 0.1)",
                                    color: "var(--danger-color)",
                                    padding: "0.4rem 0.8rem",
                                    fontSize: "0.875rem"
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MenuCard;
