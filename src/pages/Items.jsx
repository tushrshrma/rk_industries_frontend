import { useState , useEffect } from 'react';
import fetchData from '../utils/api';
import Card from '../components/card';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSidebar } from '../store/sideBarSlice';
import Spinner from "../components/Spinner"

const Items = () => {
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const isSidebarVisible = useSelector(state => state.sidebar);
  const [search , setSearch] = useState("")
  const [items , setItems] = useState([])  
  const [formVisible , setFormVisible] = useState(false)
  const [message , setMessage] = useState("")
  const [editItem , setEditItem] = useState(null)
  const [editMode , setEditMode] = useState(null);
  const [currentPage , setCurrentPage] = useState(1);
  const [totalPages , setTotalPages] = useState(1);
  const [loading , setLoading] = useState(false);
  const [showDetails , setShowDetails] = useState(null)

  useEffect(() => {
    fetchItems(currentPage , search);
  } , [currentPage])

  const fetchItems = async (page = 1 , keyword = "") => {

    setLoading(true)

    try {
      const response = await fetchData(`/item/get/all?page=${page}&limit=10&search=${encodeURIComponent(keyword)}` , 'get');
      console.log(response.data.items);
      setItems(response.data.items);
      setCurrentPage(response.data.currentPage);
      setTotalPages(response.data.totalPages === 0 ? 1 : response.data.totalPages)

    } catch ( error ) {
      console.log(error);
      setError("Failed to Fetch Items")

    } finally {
      setLoading(false)
    }

  }

  const handleDelete = async (item) => {
    if (window.confirm("Are you sure want to delete this item?")) {
        try {
           const response = await fetchData(`/item/delete/${item._id}` , 'delete');
           if(response.status === 200) {
            fetchItems(currentPage);
        }
       } catch (error) {
            console.log(error);
            setError("Something went wrong while deleting item");
        }
    }
    return
  }

  const handleEdit = (item) => {
  setEditMode(true);
  setFormVisible(true);
  setEditItem(item)
  }

  const handleSubmit = async (event) => {

  event.preventDefault()
  const data = new FormData(event.target);

  if (editItem) {
    data.append('id', editItem.id);
  }

  try {
    const endPoint = editMode ? `/item/update/${editItem.id}` : "/item/add";
    const method = editMode ? "put" : "post"
    const response = await fetchData(endPoint , method , data)

    if (response.status === 200) {
      setMessage(editMode ? "Item updated Successfully" : "Item added successfully");
      setTimeout(() => {
        fetchItems(currentPage);
        setFormVisible(false)
        setMessage("");
      } , 3000)
    }

  } catch (error) {
    console.log(error);
    setMessage(editMode ? "Failed to update item" : "Failed to add item");
  }
}

  const handleOpenFile = async ( url ) => {
    const data = {
      url 
    }
    try {
      const response = await fetchData(`/generateUrl/fileUrl`, "post" , data);
      if (response.status === 200) {
        window.open(response?.data?.fileUrl, '_blank').focus();
      }
    } catch ( error ) {
      console.log(error);
      setError("Something went wrong while opening file");
    }
  }

  return (
    <div className="w-screen h-full p-6">
      {
        formVisible && (
          <div className={`transition-all ease-in-out duration-300 ${formVisible ? 'opacity-100 fixed inset-0' : 'fixed inset-0 opacity-0 pointer-events-none'} backdrop-blur-sm flex items-center justify-center z-50`}>
      <div className='bg-white rounded-lg shadow-lg p-6 relative h-full w-full max-h-3/4 max-w-lg m-4 mt-14 mb-14 overflow-y-scroll'>
       <div className='text-xl font-semibold text-gray-800 mb-2'>{editMode ? "Edit Item" : "Add Item"}</div>
       <button className='transition-colors bg-linear-0 absolute top-3 right-4 font-bold text-gray-500 hover:text-red-800 text-2xl' onClick={() => {
        setFormVisible(false)
        setEditMode(false);
        setEditItem(null);
        fetchItems(currentPage);
        }}>&times;</button>
       
       <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
        <label htmlFor="itemName" className='block text-sm font-medium text-gray-700 mb-1'>Item Name</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="itemName" type="text" defaultValue={editItem ? editItem.itemName : ""} />
        </div>
        <div>
        <label htmlFor="itemCode" className='block text-sm font-medium text-gray-700 mb-1'>Item Code</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="itemCode" type="text" defaultValue={editItem ? editItem.itemCode : ""} />
        </div>
        <div>
        <label htmlFor="dieCode" className='block text-sm font-medium text-gray-700 mb-1'>Die Code</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="dieCode" type="text" defaultValue={editItem ? editItem.dieCode : ""} />
        </div>
        <div>
          <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-1">Material</label>
          <select name='material' className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800" defaultValue={editItem ? editItem.material : ""}>
            <option value="">Select</option>
            <option value="Silicone">Silicone</option>
            <option value="Rubber">Rubber</option>
            <option value="Plastic">Plastic</option>
          </select>
        </div>
        <div>
        <label htmlFor="quantity" className='block text-sm font-medium text-gray-700 mb-1'>Quantity "if any"</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="quantity" type="text" defaultValue={editItem ? editItem.quantity : ""}/>
        </div>
        <div>
        <label htmlFor="productionPerDay" className='block text-sm font-medium text-gray-700 mb-1'>Per Day Production</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="productionPerDay" type="text"  defaultValue={editItem ? editItem.productionPerDay : ""} required/>
        </div>
        <div>
        <label htmlFor="pdf" className="block text-sm font-medium text-gray-700 mb-1">Upload your File</label>
        <input type="file" name="pdf" id="pdf" className="block w-full border shadow-sm rounded-lg text-sm focus:z-10 focus:ring-gray-600 disabled:opacity-50 disabled:pointer-events-none file:bg-gray-100 file:border-0 file:me-4 file:py-3 file:px-4" accept=".pdf" required/>
        <p className="mt-1 text-sm text-gray-500" id="file_input_help">PDF Only(Max Size : 5MB)</p>
        </div>
        <div>
        <label htmlFor="3d" className="block text-sm font-medium text-gray-700 mb-1">Upload your File</label>
        <input type="file" name="scan" id="3d" className="block w-full border shadow-sm rounded-lg text-sm focus:z-10 focus:ring-gray-600 disabled:opacity-50 disabled:pointer-events-none file:bg-gray-100 file:border-0 file:me-4 file:py-3 file:px-4" accept=".stl,.obj,.fbx,.gltf,.glb,.stp,.step" required/>
        <p className="mt-1 text-sm text-gray-500" id="file_input_help">3D Scan only</p>
        </div>
        <div>
        <label htmlFor="price" className='block text-sm font-medium text-gray-700 mb-1'>Price</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="price" type="number" step='0.01' defaultValue={editItem ? editItem?.price : ""} required/>
        </div>
        <div>
        <label htmlFor="weight" className='block text-sm font-medium text-gray-700 mb-1'>Weight</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="weight" type="number" step='0.01' defaultValue={editItem ? editItem?.weight : ""} required/>
        </div>
        <div>
        <label htmlFor="totalPlate" className='block text-sm font-medium text-gray-700 mb-1'>Total Plates</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="totalPlate" type="number" defaultValue={editItem ? editItem?.totalPlate : ""} required/>
        </div>
        <div>
        <label htmlFor="totalPiece" className='block text-sm font-medium text-gray-700 mb-1'>Total Pieces</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="totalPiece" type="number" defaultValue={editItem ? editItem?.totalPiece : ""} required/>
        </div>
        <div>
        <label htmlFor="state" className='block text-sm font-medium text-gray-700 mb-1'>Current State</label>
        <select name="state" id="state" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800" required defaultValue={editItem ? editItem.currentState : ""}>
        <option value="">Select</option>
        <option value="Sample">Sample</option>
        <option value="Active">Active</option>
        <option value="Discarded">Discarded</option>
        </select>
        </div>
        {/* <div>
        <label htmlFor="companies" className='block text-sm font-medium text-gray-700 mb-1'>Companies</label>
        <input className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="companies" type="companies" placeholder='e.g. Apple, Google, Microsoft' defaultValue={editItem && editItem.companies.join(", ")} />
        </div> */}
        {message && <p className="text-red-600">{message}</p>}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => {
            setFormVisible(false);
            setEditMode(false);
            setEditItem(null);
            fetchItems(currentPage);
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
      )} {
      showDetails && <div className='h-screen w-screen z-0 backdrop-blur-sm fixed inset-0 flex items-center justify-center overflow-hidden'>
        <div class=" flex flex-col bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 overflow-auto">
          <div class="flex flex-col justify-between p-4 leading-normal">
              <p className='mb-3 font-normal text-gray-700'><strong >Item Name : </strong>{showDetails?.itemName}</p>
              <p className='mb-3 font-normal text-gray-700'><strong >Item Code : </strong>{showDetails?.itemCode}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Die Code : </strong>{showDetails.dieCode}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Quantity Available : </strong>{showDetails.availableQuantity}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Material : </strong>{showDetails.material}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Per Day Production : </strong>{showDetails.productionPerDay}</p>
              <p className='mb-3 flex items-center gap-3'><strong>PDF : </strong>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke='currentColor' className={`size-5 hover:cursor-pointer ${showDetails.pdfUrl ? "text-gray-700" : "text-gray-400"}`} onClick={() => handleOpenFile(showDetails?.pdfUrl)}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </p>
               <p className='mb-3 flex items-center gap-5'><strong>3D : </strong>
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke='currentColor' className={`size-5 hover:cursor-pointer ${showDetails.url3d ? "text-gray-700" : "text-gray-400"}`} onClick={() => handleOpenFile(showDetails?.url3d)}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
               </p>
              <p className='mb-3 font-normal text-gray-700'><strong >Price : </strong>{showDetails?.price || "N/A"}</p>
              <p className='mb-3 font-normal text-gray-700'><strong >Weight : </strong>{showDetails?.weight + " " + showDetails?.unit|| "N/A"}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Total Plate : </strong>{showDetails?.totalPlate || "N/A"}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Total Piece : </strong>{showDetails?.totalPiece || "N/A"}</p>
              <p className='mb-3 font-normal text-gray-700'><strong>Current State : </strong>{showDetails?.currentState || "N/A"}</p>
              <p><strong>Last Production : </strong> {showDetails?.lastProductionDate || 'Not yet came in production'}</p>
              <div className="flex gap-5 top-0 right-0 mt-4">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="transition-colors linear duration-300 size-6 hover:text-sky-800 cursor-pointer" onClick={() => handleEdit(showDetails)}>
               <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
              </svg>
   
              <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="transition-colors linear duration-300 size-6 hover:text-red-500 cursor-pointer"
              onClick={() => handleDelete(showDetails)}>
              <path 
             strokeLinecap="round" 
             strokeLinejoin="round" 
             d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
             </svg>
          </div> 
          </div>
          <button type="button" class="mr-2 mt-2 ms-auto -mx-1.5 -my-1.5 text-gray-600 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-red-500 inline-flex items-center justify-center h-8 w-8 hover:text-white" data-dismiss-target="#toast-warning" aria-label="Close" onClick={() => setShowDetails(null)}>
        <span class="sr-only">Close</span>
        <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
        </svg>
        </button> 
      </div>
      </div>    
      }
      <div className="flex justify-between items-center mb-6">
        <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-600 w-full text-center">Items</h1>
        <button type="button" className="text-white bg-gray-600 hover:bg-gray-700 transition-all ease-linear font-bold rounded-lg text-sm px-3 py-2 " onClick={() => setFormVisible(true)}>Add Item</button>
      </div>
      <div className='flex gap-2'>
       <input
        type="text"
        placeholder="Search items..."
        className="border px-4 py-2 rounded w-full mb-6"
        value={search}
        onKeyDown={(e) => {
        if (e.key === 'Enter') {
        setCurrentPage(1);
        fetchItems(currentPage , search)
        }
        }}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className='border h-10 px-4 rounded bg-gray-600 transition-colors ease-linear duration-300 text-white hover:bg-gray-700' 
      onClick={() => {
        setCurrentPage(1);
        fetchItems(currentPage , search)
      }}>Submit</button>
      </div>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {loading ? <div className='w-7xl h-full'><Spinner/></div> : items.length > 0 ? items.map((item) => {
            return <Card key={item.id} title={item.itemName}>
              <p><strong>Item Code : </strong> {item.itemCode || 'N/A'}</p>
              <p><strong>Die Code : </strong> {item.dieCode || 'N/A'}</p>
              <p><strong>Quantity Available : </strong> {item.availableQuantity || 0}</p>
              <p><strong>Material : </strong> {item.material || 'unknown'}</p>
              <p><strong>Per Day Production : </strong> {item.productionPerDay || 'unknown'}</p>
              <span className='font-bold hover:bg-gray-400 hover:text-white pb-2 pl-1 pr-1 rounded ' onClick={() => {
            setShowDetails(item);
           }}>...</span>  
      </Card>
      }) : <div className='h-100'><p className="text-gray-700 text-center">No items found....</p></div>}
      </div>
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
};

export default Items;
