import client from './client'
export const getSalesOrders = (params) => client.get('/sales', { params })
export const getSalesOrder = (id) => client.get(`/sales/${id}`)
export const createSalesOrder = (data) => client.post('/sales', data)
export const updateSalesOrder = (id, data) => client.put(`/sales/${id}`, data)
export const deleteSalesOrder = (id) => client.delete(`/sales/${id}`)
export const createInvoice = (id) => client.post(`/sales/${id}/invoice`)
export const createShipment = (id, data) => client.post(`/sales/${id}/shipment`, data)
