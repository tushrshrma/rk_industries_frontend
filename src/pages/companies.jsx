import { useEffect, useState } from "react";
import { useDispatch , useSelector } from "react-redux";
import { toggleSidebar } from "../store/sideBarSlice";
import Card from "../components/card";
import fetchData from "../utils/api";

const Companies = () => {

    const isSidebarVisible = useSelector( state => state.sidebar)
    const companies = useSelector(state => state.companies)
    const [error , setError] = useState();
    const [message , setMessage] = useState("");
    const [currentPage , setCurrentPage] = useState(1)
    const [totalPages , setTotalPages] = useState(0)
    const dispatch = useDispatch();
    const [search , setSearch] = useState("");
    const [filteredData , setFilteredData] = useState([]);
    const [formVisible , setFormVisible] = useState(false);
    const [editCompany , setEditCompany] = useState(null);
    const [editMode , setEditMode] = useState(false)

    useEffect(() => {
      getCompanies()
    }, [currentPage , search])

      const getCompanies = async () => {
        try {
          const res = await fetchData(`/company/get/all?page=${currentPage}&limit=10&search=${search}`)
          if ( res.status === 200) {
            console.log(res)
            setFilteredData(res.data.companies)
            setTotalPages(res.data.totalPages)
          }
        }
        catch (error) {
          console.log(error);
          setError("Something went wrong while fetching companies")
        }
      }

    const handleSubmit = async (event) => {
      event.preventDefault();

      const data = new FormData(event.target);
      const payload = Object.fromEntries(data.entries());

      const url = editMode ? `/company/update/${editCompany.id}` : "/company/add" ;
     
      try {
        const response = await fetchData(url , "post" , payload);
        if ( response.status === 200 ) {
          setMessage(editMode ? "Company updated successfully" : "Company added successfully");
          setTimeout(() => {
          setEditMode(false);
          setEditCompany(null);
          setFormVisible(false);
          setMessage("");
          window.location.reload(true);
          } , 1500)
        }
      }
      catch ( error ) {
        console.log(error);
        setMessage("Something went wrong while updating company")
      }
    }

    function handleEdit (company) {
     setEditCompany(company);
     setEditMode(true);
     setFormVisible(true);
    }

    const handleDelete = async (id) => {
     
      if ( window.confirm("Are you sure you want to delete this company?")) {
        try {
          const res = await fetchData(`/company/delete/${id}`);
          if (res.status === 200) {
            window.alert("Company deleted successfully");
            window.location.reload(true);
          }
         } 
         catch (error) {
          console.log(error); {
            window.alert("Something went wrong while deleting this company")
          }
         }
      }
    }
 
    return (
        <div className="w-screen h-full p-6">
        {formVisible && <div className={`transition-all ease-in-out duration-300 ${formVisible ? 'opacity-100 fixed inset-0' : 'fixed inset-0 opacity-0 pointer-events-none'}  backdrop-blur-sm flex items-center justify-center z-50`}>
    <div className={`bg-white rounded-lg shadow-lg p-6 relative h-full w-full max-h-3/4 max-w-lg m-4 mt-14 mb-14 overflow-y-scroll`}>
      <button
        onClick={(e) => {
        setEditMode(false)
        setEditCompany(null);
        setFormVisible(false);
        window.location.reload();
      }}
        className="transition-colors bg-linear-0 absolute top-3 right-4 font-bold text-gray-500 hover:text-red-800 text-2xl"
      >
        &times;
      </button>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{editMode ? "Edit Company" : 'Add Company'}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label id="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" name='name' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.name : ""} required/>
        </div>
        <div>
          <label id='gst' className="block text-sm font-medium text-gray-700 mb-1">GST No.</label>
          <input type="text" name='gst' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.gst : ""} required/>
        </div>
        <div>
          <label id='contactNo' className="block text-sm font-medium text-gray-700 mb-1">Contact No.</label>
          <input type="text" name='contactNo' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.contactNo : ""} required/>
        </div>
        <div>
          <label id='alternateNo' className="block text-sm font-medium text-gray-700 mb-1">Alternate No.</label>
          <input type="text" name='alternateNo' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.alternateNo : ""} />
        </div>
        <div>
          <label id='address' className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input type="text" name='address' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.address : ""} required/>
        </div>
        <div>
          <label id='city' className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <input type="text" name='city' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.city : ""} required/>
        </div>
        <div>
          <label id='state' className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <input type="text" name='state' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.state : ""} required/>
        </div>
        <div>
          <label id='country' className="block text-sm font-medium text-gray-700 mb-1">Country</label>
          <input type="text" name='country' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.country : ""} required/>
        </div>
        <div>
          <label id='pinCode' className="block text-sm font-medium text-gray-700 mb-1">Pin-Code</label>
          <input type="text" name='pinCode' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.pinCode : ""} required/>
        </div>
        <div>
          <label id='totalBilling' className="block text-sm font-medium text-gray-700 mb-1">Total Billing</label>
          <input type="Number" name='totalBilling' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.totalBilling : ""} required/>
        </div>
        <div>
          <label id='paymentReceived' className="block text-sm font-medium text-gray-700 mb-1">Received Payment</label>
          <input type="Number" name='paymentReceived' placeholder="" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editCompany?.paymentReceived : ""} required/>
        </div>
        {message && <p className="text-red-600">{message}</p>}

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => {
            setFormVisible(false);
            setEditMode(false)
            setEditCompany(null);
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
  </div>}
        <div className="flex justify-between items-center mb-6">
          <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
          </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-600 w-full text-center">Companies</h1>
          <button type="button" className="text-white bg-gray-600 hover:bg-gray-700 transition-all ease-linear font-bold rounded-lg text-sm px-3 py-2" onClick={() => {
            setFormVisible(true);
          }}>Add Company</button>
        </div>
        <div className='flex gap-2'>
         <input
          type="text"
          placeholder="Search items..."
          className="border px-4 py-2 rounded w-full mb-6"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            handleSearch(event.target.value);
          }}
        />
        </div>
        { companies.length < 1 ? <p className="text-red-600">Something went wrong while fetching companies....</p> :
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        { filteredData?.map( company => (
          <Card key={company?.id} title={company?.name}>
           <p><strong>GST No. : </strong> {company?.gst || 'N/A'}</p>
           <p><strong>Primary No. : </strong> {company?.contactNo || 'N/A'}</p>
           <p><strong>Alternate No. : </strong> {company?.alternateNo || 'N/A'}</p>
           <p className="h-10"><strong>Address : </strong> {company?.address || 'N/A'}</p>
           <p><strong>City : </strong> {company?.city || 'N/A'}</p>
           <p><strong>State : </strong> {company?.state || 'N/A'}</p>
           <p><strong>Country : </strong> {company?.country || 'N/A'}</p>
           <p><strong>Pincode : </strong> {company?.pincode || 'N/A'}</p>
           <p><strong>Total Billing. : </strong> {company?.totalBilling}</p>
           <p><strong>Payment Received : </strong> {company?.paymentReceived}</p>
           <div className="flex gap-5 top-0 right-0 mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="transition-colors linear duration-300 size-6 hover:text-sky-800 cursor-pointer" onClick={() => handleEdit(company)}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
           </svg>

           <svg 
           xmlns="http://www.w3.org/2000/svg" 
           fill="none" 
           viewBox="0 0 24 24" 
           strokeWidth={2} 
           stroke="currentColor" 
           className="transition-colors linear duration-300 size-6 hover:text-red-500 cursor-pointer"
           onClick={() => handleDelete(company.id)}>
           <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
       </div>
          </Card>
        ))} 
        </div>
        }
        <nav className="mt-6 flex items-center justify-center sm:mt-8" aria-label="Page navigation example">
          <ul className="flex h-8 items-center -space-x-px text-sm">
            <li>
              <a href="#" className="ms-0 flex h-8 items-center justify-center rounded-s-lg border border-e-0 border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage === 1) return;
                setCurrentPage(prev => prev - 1);
              }}
            >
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
            {totalPages > 3 && <li>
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
    )
}

export default Companies;