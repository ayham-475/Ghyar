import { apiRequest } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/endpoints";
import { Order } from "../types";
import {CartService} from "../../cart/services/cart.services"
import { useAuthSession } from "../../../Hooks/UseContext/useAuthSession";
export const orderService = {


async getOrders(store_id?: string): Promise<Order[]> {

  const orders = await apiRequest<Order[]>(API_ENDPOINTS.orders);
  const filteredOrders = store_id ? orders.filter(order => order.store_id === store_id) : orders;
  return filteredOrders;
}
,

async CreateOrder(){
  const {user} =useAuthSession()
  const carts=CartService.getUserCartWithProducts(user.id, 'standard');
  console.log("carts  :",(await carts).activeItems)
 
}


}




export const calculateOrderStats = ({orders}) => {
  const DashboardOrderData={
    total: orders.length,
    new: orders.filter((order) => order.order_status === 'new').length,
    processing: orders.filter((order) => order.order_status === 'confirmed').length,
    ready: orders.filter((order) => order.order_status === 'shipped').length,
    completed: orders.filter((order) => order.order_status === 'delivered').length,
  }

    return (
DashboardOrderData
    )}