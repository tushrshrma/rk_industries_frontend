import React , {useState , useEffect} from 'react';
import Sidebar from '../components/sidebar';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateMachine } from '../store/machineSlice';
import { updateUsers } from '../store/userSlice'
import { updateCompanies } from '../store/companiesSlice';
import fetchData from '../utils/api';

const Home = () => {

  const dispatch = useDispatch()
  const [error , setError] = useState('')

  const getMachines = async () => {
    try {
      const response = await fetchData('/machine/get/all', 'get');
      dispatch(updateMachine(response?.data?.machines));
    } catch (err) {
      console.error(err);
      setError('Failed to load machines');
    }
  };

  const getOperators = async () => {
    try {
      const response = await fetchData('/user/get/all' , 'get');
      dispatch(updateUsers(response?.data?.users));
    } catch (error) {
      console.log(error);
      setError("Failed to load Operators")
    }
  };

  const getCompanies = async () => {
    try {
      const response = await fetchData('/company/get/all' , 'get');
      dispatch(updateCompanies(response.data.companies))
    } catch ( error ) {
      console.log(error);
      setError("Failed to load companies")
    }
  }

  useEffect(() => {
    getCompanies(); 
    getOperators();
    getMachines();
  }, []);

  return (
    <div className="w-vw h-vh flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="w-full h-vh">
        <Outlet />
      </div>
    </div>
  );
};

export default Home;
