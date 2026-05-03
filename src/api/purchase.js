import client from './client'
export const getPurchaseOrders = (params) => client.get('/purchase', { params })
export const getPurchaseOrder = (id) => client.get(`/purchase/${id}`)
export const createPurchaseOrder = (data) => client.post('/purchase', data)
export const updatePurchaseOrder = (id, data) => client.put(`/purchase/${id}`, data)
export const approvePO = (id) => client.post(`/purchase/${id}/approve`)
export const receiveItems = (id, data) => client.post(`/purchase/${id}/receive`, data)
export const createBill = (id) => client.post(`/purchase/${id}/bill`)
