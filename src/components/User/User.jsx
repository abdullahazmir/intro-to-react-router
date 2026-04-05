import React, { useState } from 'react';
import { Link } from 'react-router';

const User = ({user}) => {

    const [showInfo, setShowInfo]= useState(false)
    const {id, name, email, phone} = user;
const userStyle = {
    border: '2px solid yellow',
    borderRadius: '20px',
    padding: '10px',
    margin: '10px'

}

    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p> Phone:{phone}</p>
            <p>Email: {email}</p>
            <Link to={`/users/${id}`}>Show Details</Link>

            <button onClick={()=> setShowInfo(!showInfo)}>{showInfo? 'Hide': 'Show'} Info</button>
            
            
        </div>
    );
};

export default User;