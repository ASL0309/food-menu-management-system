import { useState, useEffect } from "react";
import MenuService from "../services/menu.service";
import MenuCard from "../components/MenuCard";

const Home = () => {
    const [menus, setMenus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            const response = await MenuService.getAllMenus();
            setMenus(response.data);
            setLoading(false);
        } catch (err) {
            setError("Failed to fetch menus. Please try again later.");
            setLoading(false);
        }
    };

    const handleDelete = (id) => {
        setMenus(menus.filter(menu => menu.id !== id));
    };

    if (loading) return <div className="container text-center"><p>Loading tasty items...</p></div>;

    return (
        <div className="container">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Our <span style={{ color: "var(--primary-color)" }}>Menu</span></h1>
                <p style={{ color: "var(--text-muted)" }}>Fresh and delicious food served daily.</p>
            </div>

            {error && <div className="alert alert-danger text-center">{error}</div>}

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "2rem"
            }}>
                {menus.map((menu) => (
                    <MenuCard key={menu.id} menu={menu} onDelete={handleDelete} />
                ))}
            </div>

            {!loading && menus.length === 0 && (
                <div className="text-center" style={{ color: "var(--text-muted)", marginTop: "2rem" }}>
                    <p>No items found. Add some new dishes!</p>
                </div>
            )}
        </div>
    );
};

export default Home;
