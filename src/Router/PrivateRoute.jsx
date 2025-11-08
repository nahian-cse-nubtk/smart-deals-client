import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading} =useAuth();
    const location = useLocation();
    //console.log(location);
    if(loading){
        return <p>Loading....</p>
    }
    if(user){
        return children;
    }
    return <Navigate to = '/register' state={location.pathname}></Navigate>

};


export default PrivateRoute;