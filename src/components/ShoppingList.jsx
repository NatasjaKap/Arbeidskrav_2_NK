import ShoppingItem from './ShoppingItem'

function ShoppingList({items, toggleBought, changeQuantity}){
  return (
    <ul className="item-list">
      {items.map(item => (
        <ShoppingItem key={item.id} item={item}toggleBought={toggleBought}
          changeQuantity={changeQuantity}/>
      ))}
    </ul>
   )
  }

export default ShoppingList