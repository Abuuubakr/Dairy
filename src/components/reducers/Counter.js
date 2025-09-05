import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
    name: "counter",
    initialState: {
        cnt: 0,
    },

    reducers : {
        increment : (state, action) => {
            const { payload } =action;
            state.cnt += 1;
        },
        decrement : (state, action) => {
            state.cnt -= 1;
        },
        reset : (state, action) => {
            state.cnt = 0;
        }
    }
})

export const { increment, decrement, reset } = slice.actions;
export default slice.reducer;