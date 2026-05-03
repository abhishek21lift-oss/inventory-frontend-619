export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, minimumFractionDigits: 0 }).format(amount)

export const formatNumber = (n) =>
  new Intl.NumberFormat('en-IN').format(n)

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date))

export const getStatusBadgeClass = (status) => {
  const map = {
    'In Stock': 'badge-green', 'Low Stock': 'badge-amber', 'Out of Stock': 'badge-red',
    'Shipped': 'badge-blue', 'Packed': 'badge-purple', 'Confirmed': 'badge-cyan',
    'Draft': 'badge-amber', 'Delivered': 'badge-green', 'Received': 'badge-green',
    'Partial': 'badge-amber', 'Approved': 'badge-blue', 'Active': 'badge-green',
    'Inactive': 'badge-amber', 'In Transit': 'badge-blue', 'Pending': 'badge-amber',
    'Paid': 'badge-green', 'Not Invoiced': 'badge-amber', 'Overdue': 'badge-red',
  }
  return map[status] || 'badge-amber'
}

export const truncate = (str, n = 30) => str?.length > n ? str.slice(0, n) + '…' : str

export const generateId = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`

export const calcGST = (amount, rate) => (amount * rate) / 100

export const calcTotal = (amount, taxRate) => amount + calcGST(amount, taxRate)

export const getInitials = (name) =>
  name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?'

export const debounce = (fn, delay) => {
  let timer
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay) }
}
