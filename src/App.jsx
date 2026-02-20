import './style/style.css'
import { useState } from 'react'
import AddForm from './components/AddForm.jsx'
import ShoppingList from './components/ShoppingList.jsx'

function App() {
 
  const [items, setItems] = useState([
    { id: 1, name: 'Egg', quantity: 1, bought: true },
    { id: 2, name: 'Melk', quantity: 2, bought: false }
  ])

  const [errorMessage, setErrorMessage] = useState('')


  const addNewItem = (itemName, itemQuantity) => {
   
    if (!itemName || !itemQuantity) {
      setErrorMessage('Du må fylle ut alle felt')
      return
    }

   
    setErrorMessage('')
    const newItem = {
      id: Date.now(),
      name: itemName,
      quantity: Number(itemQuantity),
      bought: false
    }
    setItems([newItem, ...items])
  }

 
  const toggleBought = (itemId) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, bought: !item.bought } : item
    ))
  }

  const changeQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) return
    setItems(items.map(item =>
      item.id === itemId ? { ...item, quantity: Number(newQuantity) } : item
    ))
  }

  return (
    <main className="main-page">
      <section className="shopping-box">
        <h1>Handleliste</h1>
        <AddForm addNewItem={addNewItem} errorMessage={errorMessage} />
        <ShoppingList items={items}toggleBought={toggleBought}
          changeQuantity={changeQuantity} />
      </section>
    </main>
  )
}

export default App
