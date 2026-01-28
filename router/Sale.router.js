import router from 'express';
import bookStore from '../utils/bookStore.js';

const Salerouter = router();

Salerouter.get('/sales', (req, res) => {
  res.json(bookStore.Sale);
});

Salerouter.get('/sales/:id', (req, res) => {
  const saleId = parseInt(req.params.id, 10);
  const sale = bookStore.Sale.find(s => s.id === saleId);
  if (sale) {
    res.json(sale);
  } else {
    res.status(404).json({ message: 'Sale not found' });
  }
});

Salerouter.post('/sales', (req, res) => {
  const newSale = req.body;
  bookStore.Sale.push(newSale);
  res.status(201).json({ message: 'New sales created', sale: newSale });
});

salerouter.put('/sales/:id', (req, res) => {
  const saleId = parseInt(req.params.id, 10);
  const saleIndex = bookStore.Sale.findIndex(s => s.id === saleId);   
  if (saleIndex !== -1) {
    bookStore.Sale[saleIndex] = { ...bookStore.Sale[saleIndex], ...req.body };
    res.json({ message: 'Sale updated', sale: bookStore.Sale[saleIndex] });
  } else {
    res.status(404).json({ message: 'Sale not found' });
  }

});

Salerouter.delete('/sales/:id', (req, res) => {
  const saleId = parseInt(req.params.id, 10);
  const saleIndex = bookStore.Sale.findIndex(s => s.id === saleId);
  if (saleIndex !== -1) {
    bookStore.Sale.splice(saleIndex, 1);
    res.json({ message: 'Sale deleted' });
  } else {
    res.status(404).json({ message: 'Sale not found' });
  }
});s
S
export default Salerouter;

