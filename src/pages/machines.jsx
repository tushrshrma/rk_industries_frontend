import React, { useMemo, useState } from 'react';
import fetchData from '../utils/api';
import Card from '../components/card';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../store/sideBarSlice';
import { useSelector } from 'react-redux';
import AsyncSelect from 'react-select/async';

const Machines = () => {
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();
  const isSidebarVisible = useSelector( state => state.sidebar)
  const machines = useSelector(state => state.machines)
  const [formVisible , setFormVisible] = useState(false)
  const [error , setError] = useState(null)
  const[editMode , setEditMode] = useState(false)
  const [editMachine , setEditMachine] = useState(null)
  const users = useSelector( state => state.users );
  const [selectedItem , setSelectedItem] = useState(null);
  const [selectedOrder , setSelectedOrder] = useState(null);

  const operators = useMemo(() => {
      return users.filter( user => user.role === 'Operator');
  } , [users])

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
      placeholder: (base) => ({
        ...base,
        color: '#000000'
      })
  }


  const handleSubmit = async (data) => {
    data.preventDefault();
  
    const form = new FormData(data.target);
    const formData = Object.fromEntries(form.entries());

    const method = editMachine ? "put" : "post"

    const payload = {
      machineCode : formData.code,
      status : formData.status,
    }

    if ( formData.lastService && formData.lastService !== "" ) {
      payload.lastService = formData.lastService;
    }

    if ( selectedOrder ) {
      payload.assignedOrder = selectedOrder ? selectedOrder.value : editMachine.assingedOrder.id
    }

    if (formData?.assignedOperator) {
     payload.assignedOperator = formData.assignedOperator === 'none' ? "" : formData.assignedOperator;
    }

    if (selectedItem) {
      payload.assignedItem = selectedItem ? selectedItem?.value : editMachine.assignedItem.id
    }

    const endPoint = editMode ? `/machine/update/${editMachine.id}` : '/machine/add';
    console.log(payload)
    try {
    const response = await fetchData(endPoint , method , payload)
     if (response.status === 200) {
      setMessage(editMode ? 'Machine updated successfully' : 'Machine added successfully');
      setTimeout(() => {
        setFormVisible(false);
        location.reload();
        setMessage("");
        setEditMode(false);
        setEditMachine(null);
        setSelectedItem(null);

      }, 1500)
     }
  
    } catch (error) {
      console.log(error);
      setMessage(editMode ? 'Failed to edit Machine' : 'Failed to add Machine')
    }
  }

  const handleEdit = (machine) => {
   setEditMachine(machine);
   setFormVisible(true);
   setEditMode(true);
   console.log(machine)
  }

  const handleDelete = async (machine) => {
    try {
      if (window.confirm("Are you sure you want to delete this machine")) {
      const response = await fetchData(`/machine/delete/${machine.id}` , 'delete');
      if (response.status === 200) {
        location.reload();
      }
    }}
    catch ( error ) {
     console.log(error);
     setError("Something went wrong while deleting this item")
    }
  }

  let timeout = null

  const searchItems = (search) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    return new Promise ((resolve , reject) => {
      timeout = setTimeout( async () => {
      try {
      const response = await fetchData(`/item/get/all?limit=1000&search=${encodeURIComponent(search)}` , 'get')
      if (response.status === 200) {
        resolve(response.data.items.map(item => ({ value: item.id, label: item.itemName })));
   }
   else {
    resolve ([])
   }
  }
   catch (error) {
    console.log(error);
    reject('Failed to fetch items');
   }
      }, 1500);
  })
  }
  
  let ordersTimeout = null ;
  const fetchOrders = async (search) => {

    if (ordersTimeout) clearTimeout(ordersTimeout);

    return new Promise((resolve, reject) => {
      ordersTimeout = setTimeout(async () => {
        try {
          const response = await fetchData(`/orders/get/Pending?search=${search}`);
          if (response.status === 200) {
            resolve(response.data.orders.map(order => ({value : order.id , label : order.orderId})));
          } else {
            resolve([]);
          }
        } catch (error) {
          console.error("Error While fetching orders");
          reject('');
        }
      }, 1500);
    });
  }

  return (
    <div className=' w-full h-full'>
  {formVisible && <div className={`transition-all ease-in-out duration-300 ${formVisible ? 'opacity-100 fixed inset-0' : 'fixed inset-0 opacity-0 pointer-events-none'}  backdrop-blur-sm flex items-center justify-center z-50`}>
    <div className={`bg-white rounded-lg shadow-lg p-6 relative h-fit w-full max-w-lg m-4`}>
      <button
        onClick={(e) => {
        setEditMachine(null);
        setFormVisible(false);
        window.location.reload();
      }}
        className="transition-colors bg-linear-0 absolute top-3 right-4 font-bold text-gray-500 hover:text-red-800 text-2xl"
      >
        &times;
      </button>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{editMode ? "Edit Machine" : 'Add Machine'}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Machine Code</label>
          <input type="text" name='code' placeholder="e.g. 001 , 002" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editMachine?.machineCode : ""} required/>
        </div>
        <div>
          <label id='lastService' className="block text-sm font-medium text-gray-700 mb-1">Last Service Date</label>
          <input type="date" name='lastService' placeholder="e.g. 001 , 002" className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none" 
          defaultValue={editMode ? editMachine?.lastService?.split('T')[0] : ""} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Order Id</label>
          <AsyncSelect isClearable={true} placeholder={'Select'} cacheOptions={true} loadOptions={fetchOrders} styles={styles} value={selectedOrder || (editMachine?.assignedOrder && {value : editMachine.assignedOrder.id , label : editMachine.assignedOrder.orderId })} onChange={(e , { action }) => {
              if ( action === "clear" ) {
              setSelectedOrder({ value : "" , label : "Select"});
              return;
            }
              setSelectedOrder(e)
            }}/>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select name='status' className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800" defaultValue={editMode ? editMachine?.status : ""} required>
            <option value="">Select</option>
            <option value="Running">Running</option>
            <option value="Idle">Idle</option>
            <option value="Maintainence">Maintenance</option>
          </select>
        </div>
        <div>
        <label htmlFor="assignedOperator" className='block text-sm font-medium text-gray-700 mb-1'>Assigned Operator</label>
        <select className='w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-sky-800 focus:outline-none' name="assignedOperator" type="text" defaultValue={editMode ? editMachine?.assignedOperator?.id : ""}>
          <option value="">Select</option>
          {editMachine?.assignedOperator && <option value="none">None</option>}
          {
          operators.map( operator => {
            return <option key={operator.id} value={operator.id}>{operator.firstName + (operator.lastName ? ` ${operator.lastName}` :"")}</option>
          })}
        </select>
        </div>
        <div>
        <label htmlFor="assignedItem" className='block text-sm font-medium text-gray-700 mb-1'>Assigned Item</label>
        <AsyncSelect cacheOptions placeholder={'Select'} loadOptions={searchItems} styles={styles} isClearable={true} value={selectedItem || (editMachine?.assignedItem && {
        value: editMachine.assignedItem.id, label: editMachine.assignedItem.itemName})} onChange={(e , {action}) => {
          if (action === "clear") {
            setSelectedItem({value : "" , label : "Select"});
            return;
          }
          setSelectedItem(e)}}/>
        </div>
        {message && <p className="text-red-600">{message}</p>}

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => {
            setFormVisible(false);
            setEditMachine(null);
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
    <div className={formVisible ? "blur-sm " : "p-6  h-full w-full"}>
      <div className='flex justify-center mb-6 items-center'>
              <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
              </svg>
              </div>
                <div className='w-11/12 flex justify-center items-center'>
                  <h1 className="text-3xl font-bold text-gray-600">Machines</h1>
                </div>
                <button type="button" className="text-white bg-gray-600 hover:bg-gray-700 transition-all ease-linear font-bold rounded-lg text-sm px-5 py-2.5 me-2 mb-2" onClick={() => setFormVisible(true)}>Add Machine</button>
                </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {machines.map((machine) => (
          <Card key={machine.id} title={machine.name}>
            <p><strong>Machine Code:</strong> {machine.machineCode}</p>
            <p><strong>Status:</strong> <span className={
              machine.status === 'Running' ? 'text-green-600' :
              machine.status === 'Idle' ? 'text-yellow-600' :
              'text-red-600'
            }><strong>{machine.status}</strong></span></p>
            <p><strong>Last Service:</strong> {machine?.lastService?.split('T')[0] || "None"}</p>
            <p><strong>Order:</strong> {machine?.assignedOrder?.orderId || 'No order assigned'}</p>
            {machine?.assignedOrder && machine.assignedOrder !== "" && <p><strong>Company:</strong> {machine?.assignedOrder?.companyName || 'No order assigned'}</p>}
            <p><strong>Item:</strong> {machine?.assignedItem?.itemName || 'N/A'}</p>
            <p><strong>Operator:</strong> {machine?.assignedOperator?.firstName || 'N/A'}</p>

            <div className="flex gap-5 top-0 right-0 mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="transition-colors linear duration-300 size-6 hover:text-sky-800 cursor-pointer" onClick={() => handleEdit(machine)}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
           </svg>

           <svg 
           xmlns="http://www.w3.org/2000/svg" 
           fill="none" 
           viewBox="0 0 24 24" 
           strokeWidth={2} 
           stroke="currentColor" 
           className="transition-colors linear duration-300 size-6 hover:text-red-500 cursor-pointer"
           onClick={() => handleDelete(machine)}>
           <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
       </div>
          </Card>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Machines;
