const Cart = require('../models/Cart');
       const Order = require('../models/Order');

       const placeOrder = async (req, res) => {
         const { userId } = req.body;
         try {
           const cart = await Cart.findOne({ userId });
           if (!cart || cart.items.length === 0) {
             return res.status(400).json({ message: 'Cart is empty' });
           }
           const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
           const order = new Order({ userId, items: cart.items, total });
           await order.save();
           await Cart.deleteOne({ userId }); // Clear cart after order
           res.status(201).json({ message: 'Order placed successfully', order });
         } catch (err) {
           res.status(500).json({ message: 'Server error' });
         }
       };

       const getOrders = async (req, res) => {
         try {
           const orders = await Order.find({ userId: req.params.userId });
           res.status(200).json(orders);
         } catch (err) {
           res.status(500).json({ message: 'Server error' });
         }
       };

       module.exports = { placeOrder, getOrders };