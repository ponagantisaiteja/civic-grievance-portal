import axios from "axios";

export const COMPLAINT_API =
    import.meta.env.VITE_COMPLAINT_API_URL || "http://localhost:8081/api/complaints";

export const OFFICE_API =
    import.meta.env.VITE_OFFICE_API_URL || "http://localhost:8083/api/office/complaints";

// Helper to attach the JWT token to protected requests
const authHeader = () => {
    const token = localStorage.getItem("civic_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const submitComplaint = (formData) =>
    axios.post(COMPLAINT_API, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
            ...authHeader(),
        },
    });

export const getMyComplaints = () =>
    axios.get(`${COMPLAINT_API}/my`, {
        headers: authHeader(),
    });

export const getComplaintById = (id) =>
    axios.get(`${COMPLAINT_API}/${id}`);

export const getOfficeComplaints = (params = {}) =>
    axios.get(OFFICE_API, {
        params,
        headers: authHeader(),
    });

export const resolveComplaint = (id, resolutionRemarks) =>
    axios.patch(
        `${OFFICE_API}/${id}/resolve`, {
            resolutionRemarks,
            status: "RESOLVED",
        }, { headers: authHeader() }
    );

export const deleteComplaint = (id) =>
    axios.delete(`${OFFICE_API}/${id}`, {
        headers: authHeader(),
    });