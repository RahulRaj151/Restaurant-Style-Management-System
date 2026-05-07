import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import MenuCard from '../components/MenuCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchMenu } from '../services/api';

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const loadMenu = async (selectedFilter = 'all') => {
    setLoading(true);
    try {
      const queryFilter = selectedFilter === 'all' ? undefined : selectedFilter;
      const { data } = await fetchMenu(queryFilter);
      setMenuItems(data.data);
    } catch {
      toast.error('Unable to fetch menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { document.title = 'Menu | RestoManage'; loadMenu(filter); }, [filter]);

  return (
    <main className="section">
      <h2>Restaurant Menu</h2>
      <div className="filter-row">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('below100')}>Below ₹100</button>
        <button onClick={() => setFilter('100to500')}>₹100 - ₹500</button>
      </div>
      {loading ? <LoadingSpinner /> : (
        menuItems.length ? <div className="grid">{menuItems.map((item) => <MenuCard key={item._id} item={item} onOrder={() => toast.success('Order placed successfully!')} />)}</div> : <p className="center">No menu items found.</p>
      )}
    </main>
  );
};

export default MenuPage;
