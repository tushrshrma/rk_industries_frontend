import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import fetchData from '../utils/api';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword , setShowPassword] = useState(false);
  const [error , setError] = useState('')
  const navigate = useNavigate(); 
  const dispatch = useDispatch()

  const handleLogin = async (e) => {
  e.preventDefault();

  setError('')

  const data = {
    email,
    password,
  };

  try {
    const response = await fetchData('/auth/login', 'post', data);

    if(response?.status === 200) {
     
    localStorage.setItem("token", response?.data?.token);
    localStorage.setItem("firstName", response?.data?.firstName);
    localStorage.setItem("lastName", response?.data?.lastName);
    localStorage.setItem("role", response?.data?.role);
    dispatch(login({
      token: response?.data?.token ,
      role: response?.data?.role ,
      firstName : response?.data?.firstName ,
      lastName : response?.data?.lastName ,
    }))

    navigate('/dashboard');
    }
    
    if (response?.status === 400) {
      setError('Invalid Email or Password')
      return;
    }

    setError('Something went wrong. Please try again.');
    return;

  } catch (err) {
      console.log(err);
      setError('Something went wrong. Please try again.');
      return;
    }
  }

  return (
    <div className="flex items-center p-3 justify-center min-h-screen bg-gray-600">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h1>
        <form onSubmit={handleLogin} className="space-y-5">
          {error && <p className='text-red-700 font-weight-medium'>{error}</p>}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600"
              required
            />
             <div className='flex items-center gap-1.5 m-1.5'>
              <input id='showpassword' type="checkbox" checked={showPassword} onChange={() => setShowPassword(prev => !prev)} />
             <label htmlFor="showPassword" className=' text-xs text-gray-600'>{showPassword ? 'Hide' : 'Show'}</label>
             </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
