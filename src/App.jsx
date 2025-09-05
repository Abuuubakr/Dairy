import React from 'react'
import Layout from './components/Layout/Layout.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home.jsx'
import Blog from './components/Blog.jsx'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path='/blog' element={<Blog/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App