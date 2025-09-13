import { useSelector , useDispatch } from "react-redux"
import { toggleSidebar } from "../store/sideBarSlice"
import { useEffect , useState } from "react"
import fetchData from "../utils/api"
import AsyncSelect from "react-select/async"

const Orders = () => {

    const isSidebarVisible = useSelector( state => state.sidebar)
    const dispatch = useDispatch();
    const [currentPage , setCurrentPage] = useState(1);
    const [error , setError] = useState(null);
    const [status , setStatus] = useState("all");
    const [orders , setOrders] = useState([]);
    const [totalPages , setTotalPages] = useState(1);
    const [search , setSearch] = useState("");
    const [totalOrders , setTotalOrders] = useState(0);
    const [orderDetails , setOrderDetails] = useState(null);
    const [formVisible , setFormVisible] = useState(false);
    const [orderItems, setOrderItems] = useState([{ value: "", label : "" , quantity: "" }]);
    const [editMode , setEditMode] = useState(false);
    const [editOrder , setEditOrder] = useState(null);
    const [message , setMessage] = useState('')
    const [time , setTime] = useState(null)

    useEffect(() => {
      fetchOrders(currentPage , status);
    } , [currentPage , status , time])

    const styles = {
    control : (base , state) => ({
      ...base,
        padding: '2px',
        borderColor: state.isFocused ? "#000000" : '#000000',
        boxShadow: state.isFocused ? '#00588A' : 'none',
        '&:hover': {
          borderColor: '#0369a1',
        },
      }),
      menu: (base) => ({
        ...base,
        zIndex: 100,
      }),
  }

    const fetchOrders = async ( page = currentPage , currentStatus = status , currentSearch = search ) => {
      try {
        const response = await fetchData(`/orders/get/${currentStatus}?page=${page}&limit=5&search=${currentSearch}&time=${time}` , "get");
        if( response.status === 200 ) {
          const { orders, totalOrders, totalPages} = response.data
          setOrders(orders);
          setTotalPages(totalPages);
          setTotalOrders(totalOrders);
        }
      }
      catch (error) {
        console.error("Error while fetching orders : " , error);
        setError("Something went wrong while fetching orders")
      }
    }

    const downloadFile = async (url , id) => {
      try{
        const response = await fetchData('/generateUrl/fileUrl', "post" , {
          url
        });
        if (response.status === 200) {
          window.open(response.data.fileUrl, '_blank').focus();
        }
      }
      catch (error) {
        console.error("Error while downloading file : " , error);
        setError("Something went wrong while downloading file");
      }
    }

    const deleteOrder = async (id) => {
      try {
        if(window.confirm("Are you sure you want to delete this order?")) {
          const response = await fetchData('/orders/delete/' + id , "delete");
          if (response.status === 200) {
          window.alert("Order deleted successfully");
          window.location.reload();
        }
        }
      } 
      catch (error) {
        console.log("Error while deleting order : " , error);
        setError("Something went wrong while deleting order")
      }
    }

    const handleAddItemRow = () => {
    setOrderItems([...orderItems, { value: "", quantity: "" , label: "" }]);
    };

   const handleRemoveItemRow = (index) => {
   const updatedItems = orderItems.filter((item, i) => i !== index);
   setOrderItems(updatedItems);
   };

   let timeout = null;
   const searchItems = (search) => {

    if (timeout) clearTimeout(timeout);

    return new Promise((resolve , reject) => {
      timeout = setTimeout(async () => {
        try {
        const response = await fetchData(`/item/get/all?search=${search}&limit=1000`)
        if (response.status === 200 && response.data.items.length > 0) {
          resolve(response.data.items.map(item => ({ value : item.id , label : item.itemName})));
        }
        else {
          resolve([]);
        }
        }
        catch (error) {
          console.error("Error while fetching items : " , error);
          reject('Failed to fetch items');
        }
      } , 1500);
    })
   }

   const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const items = orderItems.map((item) => ({"itemId" : item.value , "quantity" : item.quantity}))
    
    formData.append("Items" , JSON.stringify(items));
    const url = editMode ? `/orders/update?id=${editOrder.id}` : '/orders/create';
    const method = editMode ? 'put' : 'post';

   try{
    const response = await fetchData(url, method , formData);
    if(response.status === 201 || response.status === 200) {
      setMessage(editMode ? "Order Updated Successfully" : "Order Added Successfully");
      setTimeout(() => {
      setFormVisible(false);
      location.reload()
      },3000)
    }
   }
   catch (error) {
    console.log("Error While creating order : ", error);
    setMessage("Error While Creating Order");
   }
   }

   const handleEdit = (order) => {
    const itemsInOrder = order.items.map((item) => ({value : item.itemId , label : item.item.itemName , quantity : item.quantity}));
    setOrderItems(itemsInOrder);
    setEditOrder(order);
    setEditMode(true);
    setFormVisible(true);
   }

   const setTimeRange = (e) => {
    console.log(e.target.value)
   }

    return (
    <div className="flex-1 p-6">
  {formVisible && (
  <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex justify-center items-center z-50">
    <div className="bg-white max-h-[90vh] mx-4 overflow-auto rounded-lg shadow-lg p-6 w-full max-w-xl relative">
      <h2 className="text-xl font-bold mb-4 text-gray-600">{`${editMode ? "Edit" : "Create"} Order`}</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-4">
          <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-1">PO Number</label>
          <input
            type="text"
            id="orderId"
            name="orderId"
            required
            className="w-full border px-3 py-2 rounded focus:border-gray-600"
            placeholder="Enter PO number"
            defaultValue={editMode ? editOrder.orderId : ""}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            required
            className="w-full border px-3 py-2 rounded focus:ring-gray-600"
            placeholder="Enter company name"
            defaultValue={editOrder ? editOrder.companyName : ""}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="Date" className="block text-sm font-medium text-gray-700 mb-1">PO Date</label>
          <input
            type="Date"
            id="Date"
            name="Date"
            required
            className="w-full border px-3 py-2 rounded focus:ring-gray-600"
            placeholder="Select PO Date"
            defaultValue={editOrder ? editOrder.createdAt.split("T")[0] : ""}
          />
        </div>
        <div className="mb-4">
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1 focus:ring-gray-600">Status</label>  
        <select name="status" id="status" defaultValue={editOrder ? editOrder.orderStatus : ""} className="w-full border px-3 py-2 rounded" required>
          <option value="">Select</option>
          <option value="Pending">Pending</option>
          <option value="inProduction">In Production</option>
          <option value="completed">Completed</option>
        </select>
        </div>

        <div className="mb-4">
        <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-1">Choose file</label>
        <input type="file" name="file" id="file" className="block w-full border shadow-sm rounded-lg text-sm focus:z-10 focus:ring-gray-600 disabled:opacity-50 disabled:pointer-events-none file:bg-gray-100 file:border-0 file:me-4 file:py-3 file:px-4" accept=".pdf"/>
        <p className="mt-1 text-sm text-gray-500" id="file_input_help">PDF Only(Max Size : 5MB)</p>
        </div>

        <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-600 mb-2">Order Items</h3>
        {orderItems.map((item, index) => (
        <div key={item.value} className="flex gap-3 mb-2 items-center">
        <AsyncSelect styles={styles} placeholder={"Search Item..."} loadOptions={searchItems} onChange={(e) => {
          const updatedOrderItems = [...orderItems];
          updatedOrderItems[index].value =  e.value;
          updatedOrderItems[index].label = e.label;
          setOrderItems(updatedOrderItems);
        }}
        defaultValue={orderItems[index].value ? orderItems[index] : null}/>
        <input
        type="number"
        placeholder="Quantity"
        onChange={(e) => {
          const items = [...orderItems];
          items[index].quantity =  e.target.value
          setOrderItems(items);
        }}
        className="w-32 border px-3 py-2 rounded"
        required
        min="1"
        defaultValue={orderItems[index]?.quantity ? orderItems[index].quantity : null}
        />
      {orderItems.length > 1 && (
        <button
          type="button"
          onClick={() => handleRemoveItemRow(index)}
          className="text-red-600 hover:text-red-800 font-bold"
        >
          ✕
        </button>
      )}
    </div>
  ))}

  <button
    type="button"
    onClick={handleAddItemRow}
    className="text-gray-600 hover:underline text-sm font-medium"
  >
    + Add another item
  </button>
</div>

{message && <p className="text-red-600">{message}</p>}

        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="bg-gray-300 text-gray-700 cursor-pointer font-semibold px-4 py-2 rounded hover:bg-gray-400"
            onClick={() => {
            setOrderItems([{ value: "", label : "" , quantity: "" }]);
            setFormVisible(false);
            setEditMode(false);
            setEditOrder(null);
          }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-gray-600 text-white cursor-pointer font-semibold px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            Submit
          </button>
        </div>
      </form>

      <button
        className="absolute top-2 right-2 cursor-pointer text-gray-500 hover:text-red-600"
        onClick={() => {
        setOrderItems([{ value: "", label : "" , quantity: "" }]);
        setFormVisible(false);
        setEditMode(false);
        setEditOrder(null);
      }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
)}
        <div className='flex justify-center mb-6 items-center'>
        <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        </svg>
        </div>
        <div className='w-11/12 flex justify-center items-center'>
        <h1 className="text-3xl font-bold text-gray-600">Orders</h1>
        </div>
        <button type="button" className="text-white bg-gray-600 hover:bg-gray-700 transition-all ease-linear font-bold rounded-lg text-sm px-3 py-2 " onClick={() => setFormVisible(true)}>Create Order</button>
        </div>
  <section className=" py-8 antialiased">
  <div className=" px-4">
      <div className="gap-4 sm:flex sm:items-center sm:justify-between">
        <div className='flex gap-2 items-center'>
       <input
        type="text"
        placeholder="Search Order..."
        className="border px-4 py-2 rounded"
        value={search}
        onKeyDown={(e) => {
        if (e.key === 'Enter') {
        setCurrentPage(1);
        fetchOrders(1 , "all" , e.target.value);
        }
        }}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className='border h-10 px-4 rounded bg-gray-600 transition-colors ease-linear duration-300 text-white hover:bg-gray-700' 
      onClick={() => {
        setCurrentPage(1);
        fetchOrders(1 , "all" , search);
      }}>Submit</button>
      </div>

        <div className="mt-6 gap-4 space-y-4 sm:mt-0 sm:flex sm:items-center sm:justify-end sm:space-y-0">
          <div>
            <label htmlFor="order-type" className="sr-only mb-2 block text-sm font-medium text-gray-900">Select order type</label>
            <select id="order-type" className="block w-full min-w-[8rem] rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500" onChange={(e) => setStatus(e.target.value)} defaultValue={status}>
              <option value="all">All orders</option>
              <option value="Pending">Pending</option>
              <option value="inProduction">In Production</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <span className="inline-block font-bold text-gray-600 "> from </span>

          <div>
            <label htmlFor="duration" className="sr-only mb-2 block text-sm font-medium text-gray-900">Select duration</label>
            <select id="duration" className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500" defaultValue={""} onChange={setTimeRange}>
              <option value="">this week</option>
              <option value="this month">this month</option>
              <option value="last 3 months">the last 3 months</option>
              <option value="lats 6 months">the last 6 months</option>
              <option value="this year">this year</option>
            </select>
          </div>
        </div>
      </div>
      <div className="py-4">Showing {totalOrders} Results</div>
      { error && <div>{error}</div>}
      {
        orders.length > 0 && orders.map((order) => (
        <div key={order.id} className={!orderDetails && "border-b border-gray-300"}>
        <div key={order.id} className="mt-6 flow-root sm:mt-8">
        <div className="divide-y divide-gray-200 ">
          <div className="flex flex-wrap items-center gap-y-4 py-6">
            <dl className="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt className="text-base font-medium text-gray-500 ">PO Number:</dt>
              <dd className="mt-1.5 text-base font-semibold text-gray-900">{order.orderId}</dd>
            </dl>

            <dl className="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt className="text-base font-medium text-gray-500 ">Date:</dt>
              <dd className="mt-1.5 text-base font-semibold text-gray-900 ">{order.createdAt.split("T")[0]}</dd>
            </dl>

            <dl className="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt className="text-base font-medium text-gray-500 ">Company:</dt>
              <dd className="mt-1.5 text-base font-semibold text-gray-900 ">{order.companyName}</dd>
            </dl>

            <dl className="w-1/2 sm:w-1/4 lg:w-auto lg:flex-1">
              <dt className="text-base font-medium text-gray-500 ">Status:</dt>
              <dd className="mt-1.5 text-base font-semibold text-gray-900 ">
                {order.orderStatus}
              </dd>
            </dl>

            <div className="w-full grid sm:grid-cols-2 lg:flex lg:w-64 lg:items-center lg:justify-end gap-4">
              <div className="w-full inline-flex justify-between px-3 py-2 lg:w-auto gap-5">
                <svg className="w-6 h-6 text-gray-800 hover:text-sky-800 cursor-pointer " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"
                onClick={() => handleEdit(order)}>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z"/>
                </svg>
                <svg className={`w-6 h-6 ${order.fileUrl ? "text-gray-800 hover:text-sky-800 cursor-pointer" : "text-gray-400 cursor-not-allowed"}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => {
                  if (order.fileUrl) downloadFile(order.fileUrl);
                  return;
                }}>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 13V4M7 14H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-2m-1-5-4 5-4-5m9 8h.01"/>
                </svg>
                <svg className="w-6 h-6 text-gray-900 hover:text-red-700 cursor-pointer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => {deleteOrder(order.id)}}>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/>
                </svg>
                </div>
                {orderDetails !== order.id ? <svg className="w-6 h-6 text-gray-800 cursor-pointer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => setOrderDetails(order.id)}>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7"/>
                </svg> :
                <svg className="w-6 h-6 text-gray-800 cursor-pointer" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => setOrderDetails(null)}>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 15 7-7 7 7"/>
                </svg>}
            </div>
          </div>
        </div>
      </div>
      {order.items.length === 0 && <div className="text-center text-gray-500 py-4">No items in this order</div>}
      {orderDetails === order.id && order.items.length > 0 && <div className="mt-4 w-full border border-gray-400 rounded-lg overflow-hidden">
      <div className={`grid grid-cols-3 bg-gray-100 text-gray-700 font-semibold text-sm`}>
      <div className="p-3 border-r border-gray-300">Items</div>
      <div className="p-3 border-r border-gray-300 text-center">Required Quantity</div>
      <div className="p-3 border-r border-gray-300 text-center">Available Quantity</div>
      </div>
      {order.items.map((item) => (
      <div
      key={item.id}
      className={`grid grid-cols-3 border-t border-gray-300 hover:bg-gray-50 transition-colors`}
      >
      <div className="p-3 border-r border-gray-300">{item.item.itemName}</div>
      <div className="p-3 border-r border-gray-300 text-center">{item.quantity}</div>
      <div className="p-3 border-r border-gray-300 text-center">{item.item.availableQuantity}</div>
      </div>
  ))}
</div>}
      </div>
        ))
      }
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
</section>
</div>
    )
}

export default Orders;