import api from "./api";

const API_URL = "/menu";

const getAllMenus = (category) => {
    let url = API_URL;
    if (category) {
        url += `?category=${category}`;
    }
    return api.get(url);
};

const getMenuById = (id) => {
    return api.get(`${API_URL}/${id}`);
};

const createMenu = (data) => {
    return api.post(API_URL, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

const updateMenu = (id, data) => {
    return api.put(`${API_URL}/${id}`, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

const deleteMenu = (id) => {
    return api.delete(`${API_URL}/${id}`);
};

const MenuService = {
    getAllMenus,
    getMenuById,
    createMenu,
    updateMenu,
    deleteMenu,
};

export default MenuService;
