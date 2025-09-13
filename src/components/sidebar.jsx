import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../store/sideBarSlice';
import { useSelector } from 'react-redux';

const Sidebar = () => {

  const dispatch = useDispatch();
  const sidebarValue = useSelector( state => state.sidebar);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('fullName')
  }

  return (
    <div className={`${sidebarValue && 'invisible'}fixed inset-0 z-50`}>
      <div className={`fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${sidebarValue ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => dispatch(toggleSidebar())}></div>
    <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-600 text-white p-4 transform transition-transform duration-300 ease-in-out
    ${sidebarValue ? 'translate-x-0' : '-translate-x-64'}`}>
      <div className='h-fit w-fit flex justify-center items-center gap-3 mb-10'>
        <h2 className="text-2xl font-bold">RK INDUSTRIES</h2>
        <div className='p-2 rounded-md hover:bg-gray-700 cursor-pointer' onClick={() => dispatch(toggleSidebar())}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className='size-6'>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
        </div>

      </div>
      <nav className="flex flex-col gap-1">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() => dispatch(toggleSidebar()) , 500)}
        >
          <svg className='h-6 w-6' viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="7" height="7" rx="1" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
          <rect x="3" y="14" width="7" height="7" rx="1" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
          <rect x="14" y="3" width="7" height="7" rx="1" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
          <rect x="14" y="14" width="7" height="7" rx="1" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Dashboard
        </NavLink>
        <NavLink
          to="/orders"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() => dispatch(toggleSidebar()) , 500)}>
            <svg className='h-6 w-6' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="5" y="4" width="14" height="17" rx="2" stroke="#ffffff" strokeWidth="2"/>
            <path d="M9 9H15" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
            <path d="M9 13H15" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
            <path d="M9 17H13" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          Orders
        </NavLink>
        <NavLink
          to="/machines"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() => dispatch(toggleSidebar()) , 500)}
        >
          <svg fill="#ffffff" className='h-6 w-6' version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
	 viewBox="0 0 512 512" xmlSpace="preserve">
<g>
	<g>
		<path d="M407.306,252.348h-4.55V32.202h4.55c8.892,0,16.101-7.209,16.101-16.101C423.407,7.209,416.198,0,407.306,0H104.694
			c-8.892,0-16.101,7.209-16.101,16.101c0,8.892,7.209,16.101,16.101,16.101h4.55v220.146h-4.55
			c-8.892,0-16.101,7.209-16.101,16.101v44.591c0,8.892,7.209,16.101,16.101,16.101h4.55v166.757
			c0,8.892,7.209,16.101,16.101,16.101h261.31c8.892,0,16.101-7.209,16.101-16.101V329.142h4.55c8.892,0,16.101-7.209,16.101-16.101
			v-44.591C423.407,259.557,416.198,252.348,407.306,252.348z M141.445,32.202h229.109v28.707H141.445V32.202z M141.445,93.111
			h98.454v51.194l-18.305,14.293c-4.905,3.83-7.164,10.144-5.801,16.216l4.294,19.128c1.948,8.677,10.562,14.131,19.236,12.184
			c8.676-1.947,14.131-10.56,12.183-19.236l-2.062-9.185l6.553-5.118l6.553,5.118l-2.062,9.185
			c-1.947,8.676,3.507,17.288,12.183,19.236c1.187,0.266,2.373,0.394,3.541,0.394c7.367,0,14.014-5.089,15.695-12.578l4.294-19.128
			c1.363-6.072-0.895-12.386-5.801-16.216l-18.305-14.293V93.111h98.454v159.237h-16.724v-14.083
			c0-8.892-7.209-16.101-16.101-16.101s-16.101,7.209-16.101,16.101v14.083h-10.11v-14.083c0-8.892-7.209-16.101-16.101-16.101
			c-8.892,0-16.101,7.209-16.101,16.101v14.083H141.445V93.111z M141.445,479.798V329.142h229.108v150.656H141.445z M391.205,296.94
			h-270.41V284.55h270.41V296.94z"/>
	</g>
</g>
<g>
	<g>
		<circle cx="325.101" cy="363.733" r="15.303"/>
	</g>
</g>
<g>
	<g>
		<path d="M284.546,347.633H171.594c-8.892,0-16.101,7.209-16.101,16.101c0,8.892,7.209,16.101,16.101,16.101h112.952
			c8.892,0,16.101-7.209,16.101-16.101C300.647,354.842,293.438,347.633,284.546,347.633z"/>
	</g>
</g>
</svg>
          Machines
        </NavLink>
        <NavLink
          to="/operators"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() => dispatch(toggleSidebar()) , 500)}
        >
        <svg className="h-6 w-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="white">
  <path d="M11 13.27c-.22 0-.41-.18-.41-.41s.18-.41.41-.41h1.91c.22 0 .41.18.41.41s-.18.41-.41.41H11zM4.37 8.47c-.34 0-.64-.3-.64-.64 0-.34.3-.64.64-.64h.58c.21 0 .37-.15.38-.36.18-2.32 1.57-4.44 3.66-5.49.09-.05.2-.07.28-.07.34 0 .64.3.64.64v1.31c0 .21.17.38.38.38s.38-.17.38-.38V1.32c0-.33.25-.61.55-.64.25-.04.51-.04.75-.04.29 0 .58.02.82.04.32.04.55.31.55.64v1.91c0 .21.17.38.38.38s.38-.17.38-.38V1.32c0-.34.3-.64.64-.64.08 0 .19.02.3.07 2.09 1.05 3.47 3.17 3.64 5.49.02.21.17.36.38.36h.58c.34 0 .64.3.64.64 0 .34-.3.64-.64.64H4.37z" />
  <path d="M1.95 23.95c-.5 0-.96-.21-1.27-.55-.27-.31-.38-.72-.29-1.1.77-3.84 4.25-6.98 8.78-7.88-1.74-1.12-2.8-3.18-2.8-5.48v-.13h11.12v.13c0 2.27-1.06 4.33-2.82 5.48 4.53.91 8.01 4.05 8.78 7.88.08.38-.02.79-.29 1.1-.31.34-.77.55-1.27.55H1.95zM12 15.26c-2.56 0-5.02.75-6.94 2.13-1.85 1.31-3.07 3.14-3.45 5.11-.02.09.02.17.06.19.09.1.2.17.35.17h19.34c.14 0 .27-.06.34-.15.02-.02.08-.1.04-.19-.37-1.97-1.6-3.8-3.45-5.13-1.91-1.37-4.37-2.13-6.93-2.13zM7.62 9.9c.41 2.44 2.22 4.2 4.38 4.2s3.97-1.76 4.38-4.2H7.62z" />
</svg>
          Operators
        </NavLink>
        <NavLink
          to="/items"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() => dispatch(toggleSidebar()) , 500)}
        >
          <svg className='h-6 w-6' version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
	 viewBox="0 0 428.133 428.133" xmlSpace="preserve">
   <path id="XMLID_290_" d="M65.445,0H41.074C23.776,0,9.703,14.072,9.703,31.37v365.572c0,3.866,3.134,7,7,7h33.889
	c1.904,0,3.726-0.775,5.046-2.147c1.319-1.373,2.023-3.224,1.949-5.126l-9.52-243.714c-0.147-3.757-3.235-6.727-6.995-6.727H23.703
	V31.37c0-9.578,7.793-17.37,17.371-17.37h24.371c3.866,0,7-3.134,7-7S69.312,0,65.445,0z M34.341,160.229l8.973,229.714h-19.61
	V160.229H34.341z M143.37,55.368l13.034,243.715c0.206,3.86-2.756,7.157-6.616,7.364c-0.128,0.007-0.254,0.01-0.38,0.01
	c-3.695,0-6.784-2.893-6.984-6.626L129.39,56.116c-0.206-3.86,2.756-7.157,6.616-7.364C139.841,48.54,143.163,51.507,143.37,55.368z
	 M172.366,396.942c0,3.866-3.134,7-7,7h-45.333c-3.866,0-7-3.134-7-7V363.24L94.002,7.374c-0.103-1.919,0.588-3.795,1.91-5.189
	C97.233,0.79,99.07,0,100.992,0h159.939c1.922,0,3.759,0.79,5.08,2.185c1.322,1.395,2.013,3.271,1.91,5.189l-8.231,153.909
	c-0.207,3.86-3.468,6.837-7.364,6.616c-3.86-0.207-6.822-3.504-6.616-7.364L253.547,14h-145.17l18.292,342.054h37.543
	c3.866,0,7,3.134,7,7s-3.134,7-7,7h-37.179v19.889h38.333C169.232,389.942,172.366,393.076,172.366,396.942z M72.445,32.421
	c0,3.866-3.134,7-7,7H41.074c-3.866,0-7-3.134-7-7s3.134-7,7-7h24.371C69.312,25.421,72.445,28.555,72.445,32.421z M72.445,56.965
	c0,3.866-3.134,7-7,7H41.074c-3.866,0-7-3.134-7-7s3.134-7,7-7h24.371C69.312,49.965,72.445,53.099,72.445,56.965z M72.445,81.882
	c0,3.866-3.134,7-7,7H41.074c-3.866,0-7-3.134-7-7s3.134-7,7-7h24.371C69.312,74.882,72.445,78.016,72.445,81.882z M259.442,315.078
	c0,3.866-3.134,7-7,7h-2.026c-3.866,0-7-3.134-7-7s3.134-7,7-7h2.026C256.309,308.078,259.442,311.212,259.442,315.078z
	 M231.975,372.532c0,3.866-3.134,7-7,7h-2.027c-3.866,0-7-3.134-7-7s3.134-7,7-7h2.027
	C228.841,365.532,231.975,368.666,231.975,372.532z M321.719,240.646c0,3.866-3.134,7-7,7h-61.942c-3.866,0-7-3.134-7-7s3.134-7,7-7
	h61.942C318.585,233.646,321.719,236.779,321.719,240.646z M411.43,188.523h-76.616c-0.546,0-1.076,0.063-1.586,0.181
	c-1.437-0.119-2.891-0.181-4.357-0.181h-90.243c-28.741,0-52.124,23.383-52.124,52.123v135.364c0,28.74,23.383,52.122,52.124,52.122
	h90.243c26.366,0,48.223-19.68,51.653-45.122h30.906c3.866,0,7-3.134,7-7V195.523C418.43,191.657,415.296,188.523,411.43,188.523z
	 M366.991,376.011c0,21.021-17.102,38.122-38.121,38.122h-90.243c-21.021,0-38.124-17.102-38.124-38.122v-99.856
	c9.522,10.215,23.09,16.612,38.124,16.612h90.243c15.033,0,28.6-6.397,38.121-16.612V376.011z M328.87,278.767h-90.243
	c-21.021,0-38.124-17.101-38.124-38.121s17.103-38.122,38.124-38.122h90.243c21.02,0,38.121,17.102,38.121,38.123
	C366.991,261.666,349.89,278.767,328.87,278.767z M404.43,369.011h-23.438V240.646v-0.001c0-15.033-6.397-28.601-16.612-38.122
	h40.051V369.011z M231.975,334.23c0,3.866-3.134,7-7,7h-2.027c-3.866,0-7-3.134-7-7s3.134-7,7-7h2.027
	C228.841,327.23,231.975,330.364,231.975,334.23z M259.442,353.38c0,3.866-3.134,7-7,7h-2.026c-3.866,0-7-3.134-7-7s3.134-7,7-7
	h2.026C256.309,346.38,259.442,349.514,259.442,353.38z M259.442,391.686c0,3.866-3.134,7-7,7h-2.026c-3.866,0-7-3.134-7-7
	s3.134-7,7-7h2.026C256.309,384.686,259.442,387.819,259.442,391.686z" fill="#ffffff" stroke="white" strokeWidth='2'/>
</svg>
          Items
        </NavLink>
        <NavLink
        to="/companies"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          }
          onClick={() => setTimeout(() =>  {
            dispatch(toggleSidebar());
          } , 500)} 
        >
          <svg className='h-6 w-6' viewBox="0 0 24 24" fill='#ffffff' id="company-small-24px" xmlns="http://www.w3.org/2000/svg">
          <path id="company-small-24px-2" data-name="company-small-24px" d="M16,4H2A2.006,2.006,0,0,0,0,6V24H18V6A2.006,2.006,0,0,0,16,4ZM8,22V18h2v4Zm8,0H12V17a.945.945,0,0,0-1-1H7a.945.945,0,0,0-1,1v5H2V6H16ZM8,10H6V8H8Zm4,0H10V8h2ZM8,14H6V12H8Zm4,0H10V12h2Z" transform="translate(3 -2)"/>
          <rect id="Retângulo_222" data-name="Retângulo 222" width="24" height="24" opacity="0"/>
          </svg>
        Companies</NavLink>
        <NavLink
        to="/"
          className={({ isActive }) =>
          `flex items-center gap-1 py-2 rounded-md px-5 hover:bg-gray-700 ${
           isActive ? 'bg-gray-700' : ''
          }`
          } onClick={() => setTimeout(() =>  {
            dispatch(toggleSidebar());
            handleLogout();
          } , 500)}
        >
          <svg fill="#ffffff" className='h-6 w-6' viewBox="0 0 36 36" version="1.1"  preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
    <path d="M7,6H23v9.8h2V6a2,2,0,0,0-2-2H7A2,2,0,0,0,5,6V30a2,2,0,0,0,2,2H23a2,2,0,0,0,2-2H7Z" className="clr-i-outline clr-i-outline-path-1"></path><path d="M28.16,17.28a1,1,0,0,0-1.41,1.41L30.13,22H15.63a1,1,0,0,0-1,1,1,1,0,0,0,1,1h14.5l-3.38,3.46a1,1,0,1,0,1.41,1.41L34,23.07Z" className="clr-i-outline clr-i-outline-path-2"></path>
    <rect x="0" y="0" width="36" height="36" fillOpacity="0"/>
           </svg>
        Logout</NavLink>
      </nav>
    </aside>
    </div>
  );
};

export default Sidebar;