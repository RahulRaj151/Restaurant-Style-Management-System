import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { addMenuItem, fetchConsumers, fetchMenu } from '../services/api';

const DashboardPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [consumers, setConsumers] = useState([]);
  const [newItem, setNewItem] = useState({ itemName: '', description: '', price: '', image: '' });

  const loadData = async () => {
    try {
      const [menuRes, conRes] = await Promise.all([fetchMenu(), fetchConsumers()]);
      setMenuItems(menuRes.data.data);
      setConsumers(conRes.data.data);
    } catch {
      toast.error('Failed to load dashboard data');
    }
  };

  useEffect(() => { document.title = 'Dashboard | RestoManage'; loadData(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addMenuItem({ ...newItem, price: Number(newItem.price) });
      toast.success('Menu item added');
      setNewItem({ itemName: '', description: '', price: '', image: '' });
      loadData();
    } catch {
      toast.error('Failed to add menu item');
    }
  };

  return <main className="dashboard"><aside><h3>Admin Panel</h3><p>Working Hours: 9:00 AM - 11:00 PM</p></aside><section><h2>Add Menu Item</h2><form className="form" onSubmit={handleAdd}><input placeholder="Item Name" value={newItem.itemName} onChange={(e) => setNewItem({ ...newItem, itemName: e.target.value })} required /><input placeholder="Description" value={newItem.description} onChange={(e) => setNewItem({ ...newItem, description: e.target.value })} required /><input type="number" placeholder="Price" value={newItem.price} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} required /><input placeholder="Image URL" value={newItem.image} onChange={(e) => setNewItem({ ...newItem, image: e.target.value })} required /><button>Add Item</button></form><h2>Menu Items</h2><div className="table">{menuItems.map((m) => <p key={m._id}>{m.itemName} - ₹{m.price}</p>)}</div><h2>Registered Consumers</h2><div className="table">{consumers.length ? consumers.map((c) => <p key={c._id}>{c.name} ({c.email})</p>) : <p>No consumers yet.</p>}</div></section></main>;
};

export default DashboardPage;
