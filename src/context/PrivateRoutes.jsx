import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from './AuthContext';

const PrivateRoutes = ({ children }) => {

  // =====Data from AuthContext=====
  const { user, loading } = useContext(AuthContext)

  // =======useState========

  const location = useLocation();

  // console.log("From Private Route: ", user);

  if(loading) {
    return <h1>Loading...</h1>
  }

  if(!user) {
    return <Navigate to="/login" state={location?.pathname}></Navigate>
  }

  return children
};

export default PrivateRoutes;