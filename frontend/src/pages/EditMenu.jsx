import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MenuService from "../services/menu.service";

const EditMenu = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [menu, setMenu] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
    });

    // Keep file separate as we only update if user selects new one
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await MenuService.getMenuById(id);
                const data = response.data;
                setMenu(data);
                setFormData({
                    name: data.name,
                    description: data.description,
                    price: data.price,
                    category: data.category
                });
                setLoading(false);
            } catch (error) {
                setMessage("Error fetching menu details.");
                setLoading(false);
            }
        };

        fetchMenu();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage("");

        const data = new FormData();
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("price", formData.price);
        data.append("category", formData.category);
        if (file) {
            data.append("file", file);
        }

        try {
            await MenuService.updateMenu(id, data);
            navigate("/menu");
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();
            setMessage("Error: " + resMessage);
            setSubmitting(false);
        }
    };

    if (loading) return <div className="container text-center text-white mt-5">Loading...</div>;

    return (
        <div className="container" style={{ display: "flex", justifyContent: "center", paddingTop: "2rem" }}>
            <div className="card" style={{ width: "100%", maxWidth: "600px" }}>
                <h2 className="text-center" style={{ marginBottom: "2rem" }}>Edit Item</h2>

                {message && (
                    <div className="alert alert-danger text-center" style={{ color: "var(--danger-color)" }}>{message}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Item Name</label>
                        <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea className="form-control" name="description" rows="3" value={formData.description} onChange={handleChange} required />
                    </div>


                    <div className="form-group">
                        <label>Price ($)</label>
                        <input type="number" step="0.01" className="form-control" name="price" value={formData.price} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select className="form-control" name="category" value={formData.category} onChange={handleChange} required>
                            <option value="">Select Category</option>
                            <option value="Main">Main Course</option>
                            <option value="Appetizer">Appetizer</option>
                            <option value="Dessert">Dessert</option>
                            <option value="Beverage">Beverage</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>New Image (optional)</label>
                        <input type="file" className="form-control" onChange={handleFileChange} accept="image/*" />
                        {menu && menu.imageUrl && !file && (
                            <div className="mt-2">
                                <small>Current image: {menu.imageUrl}</small>
                            </div>
                        )}
                    </div>

                    <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                        <button type="button" className="btn" style={{ backgroundColor: "#6c757d", flex: 1 }} onClick={() => navigate("/menu")}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={submitting}>
                            {submitting ? "Updating..." : "Update Item"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditMenu;
