import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';


const Header = () => {

  return (
    <Navbar data-bs-theme="dark" style={{backgroundColor:"black",position:"fixed",top:0,width:"100%"}}>
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ40PL6Gp6ErHfdS1_LYV1RcX3cVDuoWhdKkg&s"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            React
          </Navbar.Brand>
          <Nav className="me-auto" style={{marginLeft:"800px"}}>
            <Link style={{textDecoration:"none"}} className='text-light ms-5' to={"/"}>Home</Link>
            <Link style={{textDecoration:"none"}} className='text-light ms-5' to={"/about"}>About</Link>
            <Link style={{textDecoration:"none"}} className='text-light ms-5' to={"/features"}>Features</Link>
            <Link style={{textDecoration:"none"}} className='text-light ms-5' to={"/contact"}>Contact</Link>
          </Nav>
        </Container>
      </Navbar>

  )
}

export default Header