import React, { useEffect, useState } from 'react';
import fetchData from '../utils/api';
import Card from '../components/card';
import Spinner from "../components/Spinner";
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../store/sideBarSlice';
import { useSelector } from 'react-redux';
import ProfilePicture from '../components/ProfilePicture';

const Operators = () => {
  const [operators, setOperators] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const [formVisible, setFormVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editOperator, setEditOperator] = useState(null);
  const [message, setMessage] = useState('');
  const machines = useSelector( state => state.machines );
  const [selectedItem, setSelectedItem] = useState(null);
  const [showPassword , toggleShowPassword] = useState(false);
  const isSidebarVisible = useSelector( state => state.sidebar )

  useEffect(() => {
    fetchOperators(currentPage, search);
  }, [currentPage]);

  const fetchOperators = async (page = 1, keyword = '') => {
    try {
      setLoading(true);
      const response = await fetchData(`/user/get/all?page=${page}&limit=10&search=${encodeURIComponent(keyword)}`, 'get');
      setOperators(response.data.users);
      setCurrentPage(response.data.currentPage);
      setTotalPages(response.data.totalPages || 1);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch operators');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchOperators(1, search);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries((new FormData(e.target)).entries());
    console.log(data)
    const payload = {
      firstName: data.firstName.trim(),
      email: data.email.trim(),
      role: data.role.trim(),
      dob: new Date(data.dob),
      doj : new Date(data.doj),
      salary : data.salary
    }
    
    if (data.lastName && data?.lastName !== '') {
      payload.lastName = data?.lastName.trim();
    }

    if (data.password && data.password.trim() !== '') {
      payload.password = data.password.trim();
    }
    const url = editMode ? `/user/update/${editOperator?.id}` : '/auth/register';
    const method = editMode ? 'put' : 'post';

    try{
      const response = await fetchData(url , method , payload)
      if (response.status === 200 || response.status === 201) {
        setMessage(editMode ? 'User updated successfully' : 'User added successfully');
        setTimeout(() => {
        setEditOperator(null);
        setEditMode(false);
        setFormVisible(false);
        fetchOperators(currentPage);
        setMessage('')
        } , 1500)
      }

    } catch (error) {
      console.log(error);
      setMessage('Failed to update operator');
    }
    
  }

  const handleDelete = async (operator) => {
    if (window.confirm('Are you sure you want to delete this operator?')) {
      try {
        const response = await fetchData(`/user/delete` , 'delete' , operator)
        if ( response.status === 200 ) {
          alert('Operator deleted successfully');
          fetchOperators(currentPage);
        }  
      }
      catch (error) {
        console.error('Error deleting operator : ' , error)
        setError('Failed to delete operator');
      }
    }
  }

  
  return (
    <div className="p-6 w-full">
      {
      formVisible && (
       <div className={`transition-all ease-in-out duration-300 ${formVisible ? 'opacity-100 fixed inset-0' : 'fixed inset-0 opacity-0 pointer-events-none'} backdrop-blur-sm flex items-center justify-center z-50`}>
       <div className='bg-white rounded-lg shadow-lg p-6 relative h-fit w-full max-h-3/4 max-w-lg m-4 mt-14 mb-14 overflow-y-scroll'>
       <div className='text-xl font-semibold text-gray-800 mb-2'>{editMode ? "Edit User" : "Add User"}</div>
       <button className='transition-colors bg-linear-0 absolute top-3 right-4 font-bold text-gray-500 hover:text-red-800 text-2xl' onClick={() => {
        setFormVisible(false)
        setEditMode(false);
        setEditOperator(null);
        fetchOperators(currentPage);
        }}>&times;</button>
       
       <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
        <label htmlFor="firstName" className='block text-sm font-medium text-gray-700 mb-1'>First Name</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' required name="firstName" type="text" defaultValue={editOperator ? editOperator.firstName : ""} />
        </div>
        <div>
        <label htmlFor="lastName" className='block text-sm font-medium text-gray-700 mb-1'>Last Name</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="lastName" type="text" defaultValue={editOperator ? editOperator.lastName : ""} />
        </div>
        <div>
        <label htmlFor="dob" className='block text-sm font-medium text-gray-700 mb-1'>Date of Birth</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="dob" type="date" required defaultValue={editOperator ? editOperator.dob?.split("T")[0] : ''}/>
        </div>
        <div>
        <label htmlFor="email" className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' required name="email" type="text" defaultValue={editOperator ? editOperator.email : ""} />
        </div>
        {localStorage.getItem('role') === 'Admin' && <div>
        <label htmlFor="password" className='block text-sm font-medium text-gray-700 mb-1'>{editMode ? "Change " : ""}Passowrd</label>
        <div className='flex items-center relative'>
        <input className='w-full px-4 pr-14 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' required={!editMode} name="password" type={!showPassword ? "password" : "text"} />
        {showPassword ? <span className=' p-3 absolute right-0' onClick={() => toggleShowPassword(state => !state)}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
        </span> : <span className='p-3 absolute right-0' onClick={() => toggleShowPassword(state => !state)}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
        </span>}
        </div>
        </div>}
        <div>
        <label htmlFor="doj" className='block text-sm font-medium text-gray-700 mb-1'>Date of Joining</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="doj" type="date" required defaultValue={editOperator ? editOperator.doj?.split("T")[0] : ""}/>
        </div>
        <div>
        <label htmlFor="salary" className='block text-sm font-medium text-gray-700 mb-1'>Salary</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="salary" type="number" step='0.01' required defaultValue={editOperator ? editOperator.salary : ""}/>
        </div>
        <div>
        <label htmlFor="role" className='block text-sm font-medium text-gray-700 mb-1'>Role</label>
        <select className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="role" type="text" defaultValue={editOperator ? editOperator.role : ""} required>
        <option value="">Select</option>
        <option value="Cutting">Cutting</option>
        <option value="Operator">Operator</option>
        <option value="ProductionHead">Production Head</option>
        <option value="Dispatcher">Dispatcher</option>
        <option value="Admin">Admin</option>
        </select>
        </div>
        {message && <p className="text-red-600">{message}</p>}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => {
            setFormVisible(false);
            setEditMode(false);
            setEditOperator(null);
            fetchOperators(currentPage);
          }}
            className="transition-colors linear px-4 py-2 border rounded-md text-gray-700 hover:bg-red-600 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="transition-colors linear px-4 py-2 rounded-md bg-gray-600 text-white hover:bg-gray-700"
            >
            Submit
          </button>
        </div>
       </form>
       </div>
      </div>
      )}
      <div className="flex items-center justify-between mb-4">
        <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        </svg>
        </div>
      <h1 className="text-3xl font-bold text-gray-600 mb-4 text-center">Operators</h1>
      <button type='button' className='text-white bg-gray-600 hover:bg-gray-800 cursor-pointer transition-all ease-linear font-bold rounded-lg text-sm px-3 py-3' onClick={() => {
        setFormVisible(true);
      }}>Register</button>
      </div>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search Operator..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="border px-4 py-2 rounded w-full"
        />
        <button
          onClick={handleSearch}
          className="bg-gray-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-700 transition"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {operators.length > 0 ? operators.map(operator => (
            <Card key={operator.id} title={operator.firstName + (operator.lastName ? ` ${operator.lastName}` : "")}>
              <ProfilePicture></ProfilePicture>
              <p><strong>Email:</strong> {operator.email}</p>
              <p><strong>Date of Birth:</strong> {operator.dob?.split('T')[0] || ""}</p>
              <p><strong>Date of Joining:</strong> {operator?.doj?.split("T")[0] || ""}</p>
              <p><strong>Salary:</strong> Rs {operator.salary}</p>
              <p><strong>Role:</strong> {operator.role}</p>
            <div className="flex gap-5 top-0 right-0 mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="transition-colors linear duration-300 size-6 hover:text-sky-800 cursor-pointer" onClick={() => {
              setFormVisible(true);
              setEditMode(true);
              setEditOperator(operator);
              setSelectedItem(operator.assignedItem ? { value: operator.assignedItem._id , label: operator.asssignedItem.name } : null);
            }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
           </svg>

           <svg 
           xmlns="http://www.w3.org/2000/svg" 
           fill="none" 
           viewBox="0 0 24 24" 
           strokeWidth={2} 
           stroke="currentColor" 
           className="transition-colors linear duration-300 size-6 hover:text-red-500 cursor-pointer"
           onClick={() => handleDelete(operator)}>
           <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
       </div>
            </Card>
          )) : (
            <p className="text-gray-600 text-center col-span-full">No operators found.</p>
          )}
        </div>
      )}

      <nav className="mt-6 flex items-center justify-center sm:mt-8" aria-label="Page navigation example">
        <ul className="flex h-8 items-center -space-x-px text-sm">
          <li>
            <a href="#" className="ms-0 flex h-8 items-center justify-center rounded-s-lg border border-e-0 border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage === 1) return;
              setCurrentPage(prev => prev - 1);
            }}>
              <span className="sr-only">Previous</span>
              <svg className="h-4 w-4 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7" />
              </svg>
            </a>
          </li>
          <li>
            <a href="#" className={`flex h-8 items-center justify-center ${currentPage === 1 ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}  px-3 leading-tight border border-gray-300`} onClick={() => setCurrentPage(1)}>1</a>
          </li>
          {totalPages > 1 && <li>
            <a href="#" className={`flex h-8 items-center justify-center ${currentPage === 2 ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}  px-3 leading-tight border border-gray-300`} onClick={() => setCurrentPage(2)}>2</a>
          </li>}
          {totalPages > 2 && <li>
            <a href="#" aria-current="page" className={`flex h-8 items-center justify-center ${currentPage === 3 ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}  px-3 leading-tight border border-gray-300`} onClick={() => setCurrentPage(3)}>3</a>
          </li>}
          {totalPages > 3 && <li>
            <a href="#" className="flex h-8 items-center justify-center border cursor-default border-gray-300 bg-white px-3 leading-tight text-gray-500">...</a>
          </li>}
          {totalPages > 3 && currentPage >= 4 && currentPage !== totalPages && <li>
            <a href="#" aria-current="page" className={`flex h-8 items-center justify-center ${currentPage >= 4 ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}  px-3 leading-tight border border-gray-300`} onClick={() => setCurrentPage(3)}>{ currentPage }</a>
          </li>}
          {totalPages > 4 && currentPage >= 4 && currentPage !== totalPages &&<li>
            <a href="#" className="flex h-8 items-center justify-center border cursor-default border-gray-300 bg-white px-3 leading-tight text-gray-500">...</a>
          </li>}
          {totalPages > 4 && <li>
            <a href="#" className={`flex h-8 items-center justify-center ${currentPage === totalPages ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}  px-3 leading-tight border border-gray-300`} onClick={() => setCurrentPage(totalPages)}>{totalPages}</a>
          </li>}
          <li>
            <a href="#" className="flex h-8 items-center justify-center rounded-e-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 " onClick={(e) => {
              e.preventDefault();
              if (currentPage === totalPages) return;
              setCurrentPage(prev => prev + 1)
              }} disabled={currentPage === totalPages}>
              <span className="sr-only">Next</span>
              <svg className="h-4 w-4 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
              </svg>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Operators;