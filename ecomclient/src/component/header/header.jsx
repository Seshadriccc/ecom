import React from 'react'
import './header.css'
import logo from '../../assets/logo.jpg'
import { Link } from 'react-router-dom'
export default function Header() {
  const menu=[
    {mid:1, mname:'Home', mlink:'/'},
    {mid:2, mname:'About', mlink:'/about'},
    {mid:3, mname:'signin', mlink:'/signin'},
    {mid:4, mname:'register', mlink:'/register'},
    
  ]
  return (
   <header className="header">
     <div className="logo">
       <img src={logo} alt="Logo" />
     </div>
      <nav>
        <ul>
          {menu.map((item) => (
            <li key={item.mid}>
              <Link to={item.mlink}>{item.mname}</Link>
            </li>
          ))}
        </ul>
      </nav>
   </header>
  )
}
