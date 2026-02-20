import { useState } from 'react'

function AddForm({addNewItem, errorMessage}) {
  const [inputName, setInputName] = useState('')
  const [inputQuantity, setInputQuantity] = useState('')

  const handleSubmit = (e) => {e.preventDefault()
    addNewItem(inputName, inputQuantity)
    
    if (inputName && inputQuantity){
      setInputName('')
      setInputQuantity('')
      }
    }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      
      <label>Vare</label>
      <input type="text" placeholder="..." value={inputName}
        onChange={(e) => setInputName(e.target.value)}
        className="item-input"/>

      <label>Antall</label>
      <input type="number" placeholder="2" value={inputQuantity}
        onChange={(e) => setInputQuantity(e.target.value)}
        className="quantity-input"
        min="1"/>

      {errorMessage && <p className="error-text">{errorMessage}</p>}

      <button type="submit" className="add-button">Legg til vare</button>
    </form>
  )
}

export default AddForm