const MenuCard = ({ item, onOrder }) => (
  <article className="card">
    <img src={item.image} alt={item.itemName} className="card-img" />
    <h3>{item.itemName}</h3>
    <p>{item.description}</p>
    <p className="price">₹{item.price}</p>
    <button onClick={() => onOrder(item.itemName)}>Order Now</button>
  </article>
);

export default MenuCard;
