import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

// ============================
//    ASYNC ACTIONS (THUNKS)
// ============================

// GET all ventes
export const fetchVentes = createAsyncThunk(
  "ventes/fetchVentes",
  async () => {
    const res = await api.get("/ventes");
    return res.data;
  }
);

// ADD vente
export const ajouterVente = createAsyncThunk(
  "ventes/ajouterVente",
  async (newVente) => {
    const res = await api.post("/ventes", newVente);
    return res.data;
  }
);

// UPDATE vente
export const modifierVente = createAsyncThunk(
  "ventes/modifierVente",
  async ({ id, data }) => {
    const res = await api.put(`/ventes/${id}`, data);
    return res.data;
  }
);

// DELETE vente
export const supprimerVente = createAsyncThunk(
  "ventes/supprimerVente",
  async (id) => {
    await api.delete(`/ventes/${id}`);
    return id;
  }
);

// ============================
//          SLICE
// ============================

const ventesSlice = createSlice({
  name: "ventes",
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // ---- GET ----
      .addCase(fetchVentes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVentes.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchVentes.rejected, (state) => {
        state.loading = false;
        state.error = "Erreur lors du chargement";
      })

      // ---- ADD ----
      .addCase(ajouterVente.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      // ---- UPDATE ----
      .addCase(modifierVente.fulfilled, (state, action) => {
        const index = state.list.findIndex(v => v.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })

      // ---- DELETE ----
      .addCase(supprimerVente.fulfilled, (state, action) => {
        state.list = state.list.filter(v => v.id !== action.payload);
      });
  }
});

export default ventesSlice.reducer;
