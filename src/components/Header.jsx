import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FaLaptop } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";



function Header() {

    const [userName, setUserName] = useState("")
    const [dropdownStatus, setDropDownStatus] = useState(false)

    useEffect(() => {
        if (sessionStorage.getItem('token')) {
            setUserName(sessionStorage.getItem('uname'))
        }
    }, [])

    const handleLogout=()=>{
        sessionStorage.clear()
        setUserName("")
        setDropDownStatus(!dropdownStatus)
    }

    return (
        <Navbar expand="lg" className="bg-primary">
            <Container>
                <Navbar.Brand href="/">
                    <FaLaptop style={{ fontSize: '30px' }} className='text-info' />{' '}
                    Egadgets
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto d-flex gap-3">
                        <Link to={"/cart"} className='text-decoration-none text-dark'>Cart</Link>
                        <Link to={"/orders"} className='text-decoration-none text-dark'>Orders</Link>
                    </Nav>
                    {
                        userName ?
                            <div style={{ position: 'relative' }}>
                                <span className='px-3 py-1 border shadow border-2 bg-success text-white rounded d-flex align-items-center'
                                 onClick={()=>{setDropDownStatus(!dropdownStatus)}} style={{cursor:'pointer'}}>
                                    <FaUser />{' '} {userName} {' '}<FaCaretDown/>
                                </span>
                                {
                                    dropdownStatus &&
                                    <span style={{ position: 'absolute', bottom: '-40px', left: '5px', zIndex: '1',cursor:'pointer' }}
                                     className='px-3 py-1 border shadow bg-light text-danger rounded' onClick={handleLogout}>
                                        Logout
                                    </span>
                                }

                            </div>
                            :
                            <Link to={'/auth'} className='btn btn-outline-light'>
                                Login
                            </Link>

                    }

                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default Header