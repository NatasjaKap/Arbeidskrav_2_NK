function ShoppingItem({ item, toggleBought, changeQuantity }) {
    return (
      <li className="item-row">
        <label className="item-label">
          <input type="checkbox" checked={item.bought} 
          onChange={() => toggleBought(item.id)}
            className="check-box"/>
          <span className="item-text">{item.name}</span>
        </label>
        
        <input type="number" value={item.quantity} 
        onChange={(e) => changeQuantity(item.id, e.target.value)}
          className="quantity-box"
          min="1"/>
      </li>
    )
  }
  
  export default ShoppingItem