const Order = require('../models/Order');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.placeOrder = async (req, res) => {
  try {
    const { chefId, items } = req.body; // items: [{title, price, qty}]
    const total = items.reduce((s,i)=> s + i.price * i.qty, 0);
    // create a Stripe Payment Intent (test)
    const paymentIntent = await stripe.paymentIntents.create({ amount: Math.round(total*100), currency: 'inr' });

    const order = new Order({ user: req.user.id, chef: chefId, items, total, stripePaymentIntentId: paymentIntent.id });
    await order.save();

    res.json({ clientSecret: paymentIntent.client_secret, orderId: order._id });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Not found' });
    order.status = status;
    await order.save();
    res.json({ order });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('chef');
    res.json({ orders });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
