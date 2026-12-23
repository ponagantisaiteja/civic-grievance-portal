import axios from "axios";

export const COMPLAINT_API =
    import.meta.env.VITE_COMPLAINT_API_URL || "http://localhost:8081/api/complaints";

export const OFFICE_API =
    import.meta.env.VITE_OFFICE_API_URL || "http://localhost:8083/api/office/complaints";



export const submitComplaint = (formData) =>
    axios.post(COMPLAINT_API, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

export const getComplaintById = (id) =>
    axios.get(`${COMPLAINT_API}/${id}`);

export const getOfficeComplaints = (params = {}) =>
    axios.get(OFFICE_API, { params });

export const resolveComplaint = (id, resolutionRemarks) =>
    axios.patch(`${OFFICE_API}/${id}/resolve`, {
        resolutionRemarks,
        status: "RESOLVED",
    });



export const deleteComplaint = (id) =>
    axios.delete(`${OFFICE_API}/${id}`)