export const mockItems = [
  { id: 'ITM-001', name: 'Blue Widget Pro', sku: 'BWP-4421', category: 'Electronics', qty: 142, reorder: 50, price: 1299, costPrice: 850, tax: 18, hsn: '8471', warehouse: 'Mumbai WH', status: 'In Stock', unit: 'pcs', barcode: '8901234567890', description: 'High performance blue widget' },
  { id: 'ITM-002', name: 'Steel Bracket Set', sku: 'SBS-9920', category: 'Hardware', qty: 12, reorder: 25, price: 450, costPrice: 280, tax: 18, hsn: '7318', warehouse: 'Delhi WH', status: 'Low Stock', unit: 'set', barcode: '8901234567891', description: 'Heavy duty steel bracket' },
  { id: 'ITM-003', name: 'Carbon Fiber Panel', sku: 'CFP-3310', category: 'Materials', qty: 0, reorder: 10, price: 8500, costPrice: 5200, tax: 12, hsn: '3920', warehouse: 'Mumbai WH', status: 'Out of Stock', unit: 'sheet', barcode: '8901234567892', description: 'Lightweight carbon fiber panel' },
  { id: 'ITM-004', name: 'Industrial Pump V2', sku: 'IPV-7810', category: 'Machinery', qty: 34, reorder: 5, price: 42000, costPrice: 28000, tax: 18, hsn: '8413', warehouse: 'Pune WH', status: 'In Stock', unit: 'pcs', barcode: '8901234567893', description: 'Industrial grade pump' },
  { id: 'ITM-005', name: 'Safety Helmet Pro', sku: 'SHP-1123', category: 'Safety', qty: 289, reorder: 100, price: 850, costPrice: 450, tax: 5, hsn: '6506', warehouse: 'Delhi WH', status: 'In Stock', unit: 'pcs', barcode: '8901234567894', description: 'ISI certified safety helmet' },
  { id: 'ITM-006', name: 'Digital Caliper 150mm', sku: 'DC-5510', category: 'Tools', qty: 67, reorder: 20, price: 2200, costPrice: 1400, tax: 18, hsn: '9017', warehouse: 'Pune WH', status: 'In Stock', unit: 'pcs', barcode: '8901234567895', description: 'Precision digital caliper' },
  { id: 'ITM-007', name: 'LED Strip 5M', sku: 'LED-5M-WW', category: 'Electronics', qty: 18, reorder: 30, price: 750, costPrice: 420, tax: 18, hsn: '8539', warehouse: 'Mumbai WH', status: 'Low Stock', unit: 'roll', barcode: '8901234567896', description: 'Warm white LED strip 5 meters' },
  { id: 'ITM-008', name: 'PVC Pipe 2 inch', sku: 'PVC-2IN', category: 'Plumbing', qty: 450, reorder: 100, price: 120, costPrice: 72, tax: 12, hsn: '3917', warehouse: 'Delhi WH', status: 'In Stock', unit: 'mtr', barcode: '8901234567897', description: 'Heavy duty PVC pipe 2 inch' },
]

export const mockSalesOrders = [
  { id: 'SO-2024-001', customer: 'Rahul Industries', customerId: 'CUS-001', date: '2024-01-15', deliveryDate: '2024-01-25', amount: 124500, tax: 22410, total: 146910, status: 'Shipped', items: 3, invoice: 'INV-001', paymentStatus: 'Paid' },
  { id: 'SO-2024-002', customer: 'Tech Solutions Pvt Ltd', customerId: 'CUS-002', date: '2024-01-18', deliveryDate: '2024-01-28', amount: 89200, tax: 16056, total: 105256, status: 'Packed', items: 7, invoice: 'INV-002', paymentStatus: 'Pending' },
  { id: 'SO-2024-003', customer: 'BuildMart Corp', customerId: 'CUS-003', date: '2024-01-20', deliveryDate: '2024-02-05', amount: 345000, tax: 62100, total: 407100, status: 'Confirmed', items: 12, invoice: null, paymentStatus: 'Not Invoiced' },
  { id: 'SO-2024-004', customer: 'Metro Supplies', customerId: 'CUS-004', date: '2024-01-22', deliveryDate: '2024-02-01', amount: 67800, tax: 12204, total: 80004, status: 'Draft', items: 2, invoice: null, paymentStatus: 'Not Invoiced' },
  { id: 'SO-2024-005', customer: 'Apex Manufacturing', customerId: 'CUS-005', date: '2024-01-24', deliveryDate: '2024-01-30', amount: 189500, tax: 34110, total: 223610, status: 'Delivered', items: 5, invoice: 'INV-005', paymentStatus: 'Paid' },
  { id: 'SO-2024-006', customer: 'Global Traders', customerId: 'CUS-006', date: '2024-01-25', deliveryDate: '2024-02-08', amount: 56700, tax: 10206, total: 66906, status: 'Confirmed', items: 4, invoice: null, paymentStatus: 'Not Invoiced' },
]

export const mockPurchaseOrders = [
  { id: 'PO-2024-081', vendor: 'Steel Corp India', vendorId: 'VEN-001', date: '2024-01-10', expectedDate: '2024-01-20', amount: 245000, tax: 44100, total: 289100, status: 'Received', items: 4, bill: 'BILL-081', paymentStatus: 'Paid' },
  { id: 'PO-2024-085', vendor: 'Electronics Hub', vendorId: 'VEN-002', date: '2024-01-14', expectedDate: '2024-01-24', amount: 178500, tax: 32130, total: 210630, status: 'Partial', items: 8, bill: 'BILL-085', paymentStatus: 'Partial' },
  { id: 'PO-2024-089', vendor: 'Safety First Ltd', vendorId: 'VEN-003', date: '2024-01-19', expectedDate: '2024-01-29', amount: 92000, tax: 4600, total: 96600, status: 'Approved', items: 2, bill: null, paymentStatus: 'Pending' },
  { id: 'PO-2024-092', vendor: 'Industrial Parts Co', vendorId: 'VEN-004', date: '2024-01-22', expectedDate: '2024-02-05', amount: 567000, tax: 102060, total: 669060, status: 'Draft', items: 15, bill: null, paymentStatus: 'Not Billed' },
  { id: 'PO-2024-095', vendor: 'Mumbai Plastics', vendorId: 'VEN-005', date: '2024-01-25', expectedDate: '2024-02-02', amount: 34500, tax: 4140, total: 38640, status: 'Approved', items: 3, bill: null, paymentStatus: 'Pending' },
]

export const mockCustomers = [
  { id: 'CUS-001', name: 'Rahul Industries', email: 'rahul@ri.com', phone: '+91 98765 43210', city: 'Mumbai', state: 'Maharashtra', gstin: '27AABCU9603R1ZX', pan: 'AABCU9603R', orders: 12, spent: 1245000, creditLimit: 500000, status: 'Active', paymentTerms: 'Net 30' },
  { id: 'CUS-002', name: 'Tech Solutions Pvt Ltd', email: 'contact@techsol.com', phone: '+91 87654 32109', city: 'Bangalore', state: 'Karnataka', gstin: '29AABCU9603R1ZX', pan: 'AABCU9603S', orders: 7, spent: 890000, creditLimit: 300000, status: 'Active', paymentTerms: 'Net 15' },
  { id: 'CUS-003', name: 'BuildMart Corp', email: 'info@buildmart.com', phone: '+91 76543 21098', city: 'Delhi', state: 'Delhi', gstin: '07AABCU9603R1ZX', pan: 'AABCU9603T', orders: 23, spent: 3456000, creditLimit: 1000000, status: 'Active', paymentTerms: 'Net 30' },
  { id: 'CUS-004', name: 'Metro Supplies', email: 'metro@supplies.in', phone: '+91 65432 10987', city: 'Pune', state: 'Maharashtra', gstin: '27AABCU9603R2ZX', pan: 'AABCU9603U', orders: 4, spent: 245000, creditLimit: 100000, status: 'Inactive', paymentTerms: 'Immediate' },
  { id: 'CUS-005', name: 'Apex Manufacturing', email: 'apex@mfg.in', phone: '+91 54321 09876', city: 'Chennai', state: 'Tamil Nadu', gstin: '33AABCU9603R1ZX', pan: 'AABCU9603V', orders: 18, spent: 2890000, creditLimit: 750000, status: 'Active', paymentTerms: 'Net 30' },
]

export const mockVendors = [
  { id: 'VEN-001', name: 'Steel Corp India', email: 'steel@corp.in', phone: '+91 98001 23456', city: 'Jamshedpur', state: 'Jharkhand', gstin: '20AABCS1429B1ZF', pan: 'AABCS1429B', orders: 8, spent: 2450000, status: 'Active', paymentTerms: 'Net 30' },
  { id: 'VEN-002', name: 'Electronics Hub', email: 'hub@electronics.com', phone: '+91 87001 23456', city: 'Shenzhen', state: 'Import', gstin: 'IMPORT', pan: 'FOREIGN', orders: 15, spent: 4780000, status: 'Active', paymentTerms: 'Advance' },
  { id: 'VEN-003', name: 'Safety First Ltd', email: 'safety@first.in', phone: '+91 76001 23456', city: 'Delhi', state: 'Delhi', gstin: '07AABCS1430B1ZF', pan: 'AABCS1430B', orders: 6, spent: 920000, status: 'Active', paymentTerms: 'Net 15' },
  { id: 'VEN-004', name: 'Industrial Parts Co', email: 'parts@industrial.in', phone: '+91 65001 23456', city: 'Mumbai', state: 'Maharashtra', gstin: '27AABCS1431B1ZF', pan: 'AABCS1431B', orders: 12, spent: 5670000, status: 'Active', paymentTerms: 'Net 30' },
  { id: 'VEN-005', name: 'Mumbai Plastics', email: 'info@mbiplastics.in', phone: '+91 54001 23456', city: 'Mumbai', state: 'Maharashtra', gstin: '27AABCS1432B1ZF', pan: 'AABCS1432B', orders: 9, spent: 1234000, status: 'Inactive', paymentTerms: 'Net 30' },
]

export const mockWarehouses = [
  { id: 'WH-001', name: 'Mumbai WH', code: 'MUM', location: 'Navi Mumbai, MH', address: 'Plot 42, Rabale MIDC, Navi Mumbai - 400701', capacity: 10000, used: 7250, items: 142, manager: 'Arun Sharma', phone: '+91 98765 00001', status: 'Active' },
  { id: 'WH-002', name: 'Delhi WH', code: 'DEL', location: 'Okhla Phase 2, DL', address: 'Unit 15, Okhla Phase 2 Industrial Area, Delhi - 110020', capacity: 8000, used: 4100, items: 89, manager: 'Priya Singh', phone: '+91 87654 00002', status: 'Active' },
  { id: 'WH-003', name: 'Pune WH', code: 'PUN', location: 'Pimpri-Chinchwad, MH', address: 'Gat No. 123, Pimpri Industrial Estate, Pune - 411018', capacity: 5000, used: 2890, items: 67, manager: 'Kiran Patil', phone: '+91 76543 00003', status: 'Active' },
  { id: 'WH-004', name: 'Chennai WH', code: 'CHN', location: 'Ambattur, TN', address: 'No. 88, Ambattur Industrial Estate, Chennai - 600058', capacity: 6000, used: 1200, items: 34, manager: 'Divya Kumar', phone: '+91 65432 00004', status: 'Active' },
]

export const mockActivities = [
  { id: 1, text: 'Steel Bracket Set stock updated — 12 units received from PO-2024-085', time: '2 min ago', color: '#22c55e', type: 'stock' },
  { id: 2, text: 'New sales order SO-2024-006 created for Global Traders', time: '18 min ago', color: '#4f7fff', type: 'order' },
  { id: 3, text: 'Carbon Fiber Panel is out of stock — reorder triggered', time: '1 hr ago', color: '#ef4444', type: 'alert' },
  { id: 4, text: 'Invoice INV-005 sent to Apex Manufacturing — ₹1,89,500', time: '3 hrs ago', color: '#a855f7', type: 'invoice' },
  { id: 5, text: 'Stock transfer: 50 units moved from Mumbai WH → Delhi WH', time: '5 hrs ago', color: '#f59e0b', type: 'transfer' },
  { id: 6, text: 'Purchase order PO-2024-092 approved by Manager', time: 'Yesterday', color: '#06b6d4', type: 'purchase' },
]
