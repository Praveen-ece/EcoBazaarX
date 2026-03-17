import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="form-container">
      <h2>Register</h2>
      <p>Please select the type of account you want to register:</p>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/register/user" className="btn" style={{ display: 'block', marginBottom: '15px' }}>
          Register as User
        </Link>
        <Link to="/register/seller" className="btn" style={{ display: 'block' }}>
          Register as Seller
        </Link>
      </div>
      <div style={{ marginTop: '15px', textAlign: 'center' }}>
        <Link to="/login">Back to Login</Link>
      </div>
    </div>
  );
};

export default Register;