export type Status = 'New' | 'Under review' | 'Planned' | 'Available' | 'Fulfilled' | 'Cancelled'
export type Priority = 'High' | 'Medium' | 'Low'
export type Product = { id: string; name: string; sku: string; category: string; stock: number; cost: number; price: number; threshold: number; supplier: string }
export type Request = { id: string; productId: string; customer: string; quantity: number; date: string; price: number; priority: Priority; status: Status; notes: string; sale?: number }
export const statuses: Status[] = ['New', 'Under review', 'Planned', 'Available', 'Fulfilled', 'Cancelled']
const day = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10) }
export const initialProducts: Product[] = [
  { id: 'p1', name: 'Oat Milk', sku: 'BEV-001', category: 'Dairy alternatives', stock: 0, cost: 140, price: 220, threshold: 6, supplier: 'Greenway Foods' },
  { id: 'p2', name: 'Sourdough Bread', sku: 'BAK-004', category: 'Bakery', stock: 2, cost: 95, price: 160, threshold: 5, supplier: 'The Daily Bake' },
  { id: 'p3', name: 'Greek Yogurt', sku: 'DAI-012', category: 'Dairy', stock: 3, cost: 80, price: 130, threshold: 6, supplier: 'Farm Fresh Co.' },
  { id: 'p4', name: 'Organic Eggs', sku: 'DAI-008', category: 'Dairy', stock: 4, cost: 110, price: 180, threshold: 8, supplier: 'Farm Fresh Co.' },
  { id: 'p5', name: 'Almond Butter', sku: 'PAN-016', category: 'Pantry', stock: 1, cost: 260, price: 390, threshold: 3, supplier: 'Greenway Foods' },
  { id: 'p6', name: 'Brown Rice', sku: 'PAN-009', category: 'Pantry', stock: 12, cost: 90, price: 150, threshold: 4, supplier: 'Local Harvest' },
]
export const initialRequests: Request[] = [
  {id:'r1',productId:'p1',customer:'Priya S.',quantity:2,date:day(0),price:220,priority:'High',status:'New',notes:'Asked for the unsweetened variety.'},
  {id:'r2',productId:'p2',customer:'Amit R.',quantity:2,date:day(0),price:160,priority:'High',status:'New',notes:''},
  {id:'r3',productId:'p1',customer:'Meera K.',quantity:3,date:day(1),price:220,priority:'High',status:'Under review',notes:''},
  {id:'r4',productId:'p3',customer:'Arjun P.',quantity:2,date:day(1),price:130,priority:'Medium',status:'New',notes:''},
  {id:'r5',productId:'p1',customer:'Nisha D.',quantity:2,date:day(2),price:220,priority:'Medium',status:'New',notes:''},
  {id:'r6',productId:'p2',customer:'Rohan M.',quantity:3,date:day(3),price:160,priority:'Medium',status:'Under review',notes:''},
  {id:'r7',productId:'p4',customer:'Kavita J.',quantity:2,date:day(4),price:180,priority:'High',status:'New',notes:''},
  {id:'r8',productId:'p1',customer:'Dev A.',quantity:2,date:day(5),price:220,priority:'Medium',status:'New',notes:''},
  {id:'r9',productId:'p3',customer:'Riya N.',quantity:3,date:day(6),price:130,priority:'Low',status:'Under review',notes:''},
  {id:'r10',productId:'p5',customer:'Sameer T.',quantity:1,date:day(8),price:390,priority:'Low',status:'New',notes:''},
  {id:'r11',productId:'p2',customer:'Leela B.',quantity:1,date:day(9),price:160,priority:'Medium',status:'New',notes:''},
  {id:'r12',productId:'p4',customer:'Anita V.',quantity:2,date:day(10),price:180,priority:'Low',status:'Fulfilled',notes:'Sale confirmed.',sale:360},
  {id:'r13',productId:'p3',customer:'Vikram S.',quantity:2,date:day(12),price:130,priority:'Medium',status:'Fulfilled',notes:'Sale confirmed.',sale:260},
  {id:'r14',productId:'p5',customer:'Isha R.',quantity:1,date:day(15),price:390,priority:'Low',status:'Cancelled',notes:''},
]
export const outstanding = (r: Request) => r.status !== 'Fulfilled' && r.status !== 'Cancelled'
export const money = (n: number, currency = 'INR') => new Intl.NumberFormat('en-IN', { style:'currency', currency, maximumFractionDigits: 0 }).format(n)
export function opportunities(products: Product[], requests: Request[]) {
  return products.map(product => {
    const rows = requests.filter(r => r.productId === product.id && outstanding(r))
    const qty = rows.reduce((s,r) => s+r.quantity,0)
    const recent = rows.filter(r => (Date.now() - new Date(r.date).getTime()) / 86400000 <= 7).length
    const urgent = rows.filter(r => r.priority === 'High').length
    const score = rows.length * 3 + recent * 2 + urgent * 2 + (product.stock <= product.threshold ? 2 : 0)
    return {product, rows, qty, recent, urgent, score, value: rows.reduce((s,r) => s+r.quantity*r.price,0), suggested: Math.max(0, qty-product.stock)}
  }).filter(o => o.rows.length > 0).sort((a,b) => b.score-a.score || b.value-a.value)
}
