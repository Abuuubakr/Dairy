import { createSlice } from "@reduxjs/toolkit";

let slice = createSlice({
    name: "table",
    initialState: {
        student : [],
        id : 0,
        total : 0
    },
    
    reducers: {
        addStudent (state, student){
            state.id++;
            const { payload } = student
            payload.id = state.id   
            state.total = +payload.day1hw + +payload.day1abs + +payload.day2hw + +payload.day2abs + +payload.day3hw + +payload.day3abs + +payload.day4hw + +payload.day4abs + +payload.day5hw + +payload.day5abs + +payload.exam
            payload.total = state.total
            state.student.push(payload)
        },
        del (state, action){
            const { payload } = action
            state.student.splice(payload, 1)
        }
    }
})

export const { addStudent, del } = slice.actions;
export default slice.reducer;