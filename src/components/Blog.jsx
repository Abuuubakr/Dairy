import { Button } from '@mui/material';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './reducers/Counter';

function Bog() {
  let cnt  = useSelector((state) => state.counter.cnt);
  let dispatch = useDispatch();

  return (
    <div>
      <div className='m-auto text-center mt-[50px]'>
          <Button variant='contained' color='success' onClick={() => dispatch(increment())}>+</Button>
          <Button variant='contained' sx={{marginX : "20px"}} onClick={() => dispatch(reset())}>reset</Button>
          <Button variant='contained' color='error' onClick={() => dispatch(decrement())}>-</Button>
          <p className='text-center text-[40px] mt-[30px]'>{cnt}</p>
        </div>
    </div>
  )
}

export default Bog