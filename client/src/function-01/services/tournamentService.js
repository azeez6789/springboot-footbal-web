import api from "../../common/services/api";

export const createTournament = (formData) => {
    return api.post("/tournaments", formData, {
        headers: {
            // Let the browser add the multipart boundary.
            "Content-Type": undefined,
        },
    });
};

// GET
export const getAllTournaments=()=>{
    return api.get("/tournaments");
};

export const getAllTournamentApplications = async () => {
    const response = await api.get("/player-profiles1");
    return response.data;
};

// DELETE
export const deleteTournament=(id)=>{
    return api.delete(`/tournaments/${id}`);
};

// UPDATE
export const updateTournament=(id,data)=>{
    return api.put(`/tournaments/${id}`,data);
};
