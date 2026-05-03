import client from './client'
export const getDashboardKPIs = () => client.get('/dashboard/kpis')
export const getRevenueChart = (period) => client.get('/dashboard/revenue', { params: { period } })
export const getCategoryChart = () => client.get('/dashboard/categories')
export const getRecentActivities = () => client.get('/dashboard/activities')
