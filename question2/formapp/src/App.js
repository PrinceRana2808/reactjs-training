import { useState } from 'react';
import './App.css';

function App() {
  const [itemName, setItemName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [itemList, setItemList] = useState([]);

  const handleAdd = () => {
    if (itemName.trim() !== '' && price.trim() !== '' && description.trim() !== '') {
      const newItem = {
        id: Date.now(),
        itemName,
        price,
        description
      };
      setItemList([...itemList, newItem]);
      setItemName('');
      setPrice('');
      setDescription('');
    }
  };

  const handleRemove = (id) => {
    setItemList(itemList.filter(item => item.id !== id));
  };

  return (
    <div className="App">
      <h1>Item Management</h1>
      <div className="form">
        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div className="item-list">
        {itemList.map((item) => (
          <div key={item.id} className="item-card">
            <h3>{item.itemName}</h3>
            <p>Price: {item.price}</p>
            <p>Description: {item.description}</p>
            <button onClick={() => handleRemove(item.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
