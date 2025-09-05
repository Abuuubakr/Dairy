import { configureStore } from "@reduxjs/toolkit";
import counter from "../reducers/Counter";
import students from "../reducers/students";

export const store = configureStore({
    reducer : {
        counter : counter,
        students : students
    }
});