import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UserDetails = () => {

    const user = useLoaderData();
   
    const  params = useParams();
    console.log(params)
    const {website, name}= user;
    return (
        <div>
            <h3>User details here</h3>
            <h1>{name}</h1>
            <p>{website}</p>
            
        </div>
    );
};

export default UserDetails;