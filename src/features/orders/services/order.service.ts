import { apiRequest } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/endpoints";
import { Order } from "../types";

export const orderService = {


async getOrders() {
  const orders = await apiRequest<Order[]>(API_ENDPOINTS.orders);
  return orders;
}}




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