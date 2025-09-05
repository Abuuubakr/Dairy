import {
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Slide,
  TextField,
} from "@mui/material";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, del } from "./reducers/students";


function Home() {
  let table = useSelector((state) => state.students.student);
  let dispatch = useDispatch();
  console.log(table)
  ///Modal

  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
  });

  ///Modal

  const tableSubmit = (event) => {
    event.preventDefault() 
    let obj = {
          fullname: event.target["fullname"].value,
          
            
              day1hw : event.target["day1hw"].value,
              day1abs : event.target["day1abs"].value,
            
          
          
            
              day2hw : event.target["day2hw"].value,
              day2abs : event.target["day2abs"].value,
            
          
          
            
              day3hw : event.target["day3hw"].value,
              day3abs : event.target["day3abs"].value,
            
          
          
            
              day4hw : event.target["day4hw"].value,
              day4abs : event.target["day4abs"].value,
            
          
          
            
              day5hw : event.target["day5hw"].value,
              day5abs : event.target["day5abs"].value,
            exam : event.target["exam"].value
          
      }
    dispatch(addStudent(obj))
    setOpen(!open);
  }

  return (
    <Container>
      <Button
        sx={{ marginTop: "30px", width: "90%", marginLeft: "55px" }}
        variant="contained"
        color="success"
        onClick={() => handleClickOpen()}
      >
        Add
      </Button>
      <table className="mx-auto mt-[40px]">
        <tr>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            №
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            Fullname
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            1.11.22
          </td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            Action
          </td>
        </tr>
        <tr>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"></td>
          <td
            className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse"
            colSpan={"2"}
          >
            REACT
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            H/W
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Absent
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            H/W
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Absent
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            H/W
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Absent
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            H/W
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Absent
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            H/W
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Absent
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Exam
          </td>
          <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
            Total
          </td>
          <td className="px-[20px] py-[0px] text-center border border-solid border-1px border-black border-collapse">
            Delete
          </td>
        </tr>
            {table.map((elem,index) => {
                return(
                  <tr>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.id}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse" colSpan={"2"}>{elem.fullname}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day1hw}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day1abs}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day2hw}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day2abs}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day3hw}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day3abs}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day4hw}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day4abs}</td>    
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day5hw}</td>
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.day5abs}</td>    
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.exam}</td>    
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">{elem.total}</td>    
                    <td className="px-[18px] py-[5px] text-center border border-solid border-1px border-black border-collapse">
                      <Button variant="contained" color="error" onClick={() => {dispatch(del(index))}}>Delete</Button>
                    </td>    
                  </tr>
                )
              })}
      </table>
      {/* Modal */}
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>{"Use Google's location service?"}</DialogTitle>
        <DialogContent>
        <form onSubmit={tableSubmit}>
          <div>
            <TextField
              variant="standard"
              label="Fullname"
              sx={{ width: "95%", marginLeft : "10px", marginBottom : "10px" }}
              id="standard-basic"
              name="fullname"
            />
          </div>
          <div className="grid grid-cols-2 justify-between">
            <div className="mx-[10px]"><TextField variant="standard" name="day1hw" label="Homework" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day1abs" label="Absent" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day2hw" label="Homework" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day2abs" label="Absent" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day3hw" label="Homework" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day3abs" label="Absent" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day4hw" label="Homework" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day4abs" label="Absent" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day5hw" label="Homework" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="day5abs" label="Absent" id="standard-basic" /></div>
            <div className="mx-[10px]"><TextField variant="standard" name="exam" label="Exam" id="standard-basic" /></div>
          </div>
          <Button type="submit" >Add</Button>

        </form>
        </DialogContent>
      </Dialog>
      {/* Modal */}
    </Container>
  );
}

export default Home;
