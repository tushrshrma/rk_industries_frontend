import React , { useEffect , useState } from "react";
import { toggleSidebar } from '../store/sideBarSlice';
import { useDispatch } from 'react-redux';
import { useSelector } from "react-redux";
import fetchData from "../utils/api";
import Spinner from "../components/Spinner";

const dashboard = () => {

    const isSidebarVisible = useSelector( state => state.sidebar );
    const dispatch = useDispatch();
    const runningMachines = useSelector( state => state.machines ).filter( machine => machine.status === 'Running');
    const [ordersCount , setordersCount] = useState({total : 0 , pending : 0 , inProduction : 0 , completed : 0});
    const [machinesData , setMachinesData] = useState(null);
    const [error , setError] = useState(null);
    const [loading , setLoading] = useState(true)

    useEffect(() => {
    fetchOrdersCount();
    fetchRunningMachines();
    } , [])

    const fetchOrdersCount = async () => {
      try {
        setLoading(true)
        const response = await fetchData('/orders/count');
      if ( response.status ===  200 ) {  
      setordersCount({
        total : response.data.ordersCount.total,
        pending : response.data.ordersCount.pending,
        inProduction : response.data.ordersCount.inProduction,
        completed : response.data.ordersCount.completed
      })
      }
      } catch (error) {
        console.log(error);
        setError("Failed to fetch orders count");
      } finally {
        setLoading(false)
      }
    }
    
    const fetchRunningMachines = async () => {
      try {
        setLoading(true);
        const response = await fetchData('/machine/get/all?status=Running');
        if (response.status === 200) {
        setMachinesData(response?.data?.machines)
      }
    } catch (error) {
      console.log(error);
      setError('Failed to fetch running machines')
    } finally {
      setLoading(false)
    }
  }

    return (
      loading ? <Spinner /> :
        error ? <div className="h-screen w-screen flex justify-center items-center text-red-500 bg-gray-100 p-6"><strong>{error}</strong></div> : 
        <div className="flex-1 bg-gray-100 p-6">
        <div className='flex justify-center mb-6 items-center'>
        <div className="hover:bg-gray-400 rounded-md p-2 cursor-pointer" onClick={() => dispatch(toggleSidebar())}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${isSidebarVisible && `hidden`}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        </svg>
        </div>
          <div className='w-11/12 flex justify-center items-center'>
            <h1 className="text-3xl font-bold text-gray-600">Dashboard</h1>
          </div>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">Total Orders</h2>
            <p className="text-2xl font-bold text-green-700">{ordersCount?.total}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">Pending Alignments</h2>
            <p className="text-2xl font-bold text-red-700">{ordersCount?.pending}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">Completed Orders</h2>
            <p className="text-2xl font-bold text-green-700">{ordersCount?.completed}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-2">Running Machines</h2>
            <p className="text-2xl font-bold text-green-700">{runningMachines.length}</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl max-w-fit font-semibold p-1 mb-4 flex justify-center items-center gap-2 text-gray-600"><div className="h-2 w-2 rounded-full bg-green-500"></div>Running Machines</h2>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table className="w-full text-sm text-left rtl:text-right text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-200">
            <tr>
                <th scope="col" className="px-6 py-3">
                    Machine
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Item
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Order
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Operator
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Company
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Required Qty
                </th>
                <th scope="col" className="px-6 py-3 items-center">
                    Available Qty
                </th>
            </tr>
        </thead>
        <tbody>
          {machinesData?.map((machine) => (
                <tr key={machine.id}>
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                  {machine.machineCode}
                </th>
                <td className="px-6 py-4">
                    {machine?.assignedItem?.itemName || "N/A"}
                </td>
                <td className="px-6 py-4">
                    {machine?.assignedOrder?.orderId || "N/A"}
                </td>
                <td className="px-6 py-4">
                    {machine?.assignedOperator?.firstName || "N/A"}
                </td>
                <td className="px-6 py-4">
                    {machine?.assignedOrder?.companyName || "N/A"}
                </td>
                <td className="px-6 py-4">
                    {machine?.assignedOrder?.items?.find(item => item.itemId === machine.assignedItem.id)?.quantity || "N/A"}
                </td>
                <td className="px-6 py-4">
                    {machine?.assignedItem?.availableQuantity ?? "N/A"}
                </td>
            </tr>
))}
        </tbody>
    </table>
</div>
        </div>
      </div>
    )
}

export default dashboard