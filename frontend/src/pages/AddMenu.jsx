import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuService from "../services/menu.service";

const AddMenu = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        file: null
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, file: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        const data = new FormData();
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("price", formData.price);
        data.append("category", formData.category);
        if (formData.file) {
            data.append("file", formData.file);
        }

        try {
            await MenuService.createMenu(data);
            navigate("/menu");
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();
            setMessage("Error: " + resMessage);
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ display: "flex", justifyContent: "center", paddingTop: "2rem" }}>
            <div className="card" style={{ width: "100%", maxWidth: "600px" }}>
                <h2 className="text-center" style={{ marginBottom: "2rem" }}>Add New Item</h2>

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
                        <label>Image</label>
                        <input type="file" className="form-control" onChange={handleFileChange} accept="image/*" />
                    </div>

                    <button className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }} disabled={loading}>
                        {loading ? "Adding..." : "Add to Menu"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddMenu;
