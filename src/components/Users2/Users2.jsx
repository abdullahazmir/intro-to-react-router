import React, { use } from 'react';

const Users2 = ({usersPromise}) => {
    const users = use(usersPromise)
    console.log( 'this is from users 2', users)
    return (
        <div>
            <h2>this is users 2</h2>
            
        </div>
    );
};

export default Users2;