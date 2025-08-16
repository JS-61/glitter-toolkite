import {createSlice} from "@reduxjs/toolkit";


const initialState = {
    followers: 0,
    following: 0
};

const statsSlice = createSlice({
    name: 'stats',
    initialState,
    reducers: {
        changeStats: (state, action) => {
            const { statsType, sum } = action.payload;
            const newValue = state[statsType] + sum;
            state[statsType] = newValue >= 0 ? newValue : 0;
        }
    }
});

export const { changeStats } = statsSlice.actions;
export default statsSlice.reducer;