    const Chef = require('../models/Chef');
    const User = require('../models/User');

    exports.createOrUpdateChef = async (req, res) => {
      try {
        const { bio } = req.body;
        const userId = req.user.id;
        let chef = await Chef.findOne({ user: userId });
        if (chef) { chef.bio = bio || chef.bio; await chef.save(); }
        else { chef = new Chef({ user: userId, bio }); await chef.save(); }
        res.json({ chef });
      } catch (err) { res.status(500).json({ message: err.message }); }
    };

    exports.addMenuItem = async (req, res) => {
      try {
        const userId = req.user.id;
        const { title, description, price, imageUrl } = req.body;
        let chef = await Chef.findOne({ user: userId });
        if (!chef) return res.status(400).json({ message: 'Chef profile missing' });
        chef.menu.push({ title, description, price, imageUrl });
        await chef.save();
        res.json({ menu: chef.menu });
      } catch (err) { res.status(500).json({ message: err.message }); }
    };

    exports.getChefMenu = async (req, res) => {
      try {
        const chefId = req.params.chefId;
        const chef = await Chef.findById(chefId).populate('user','name email');
        if (!chef) return res.status(404).json({ message: 'Chef not found' });
        res.json({ menu: chef.menu, chef: { id: chef._id, user: chef.user } });
      } catch (err) { res.status(500).json({ message: err.message }); }
    };

exports.listChefs = async (req,res) => {
  try{
    const chefs = await Chef.find().populate('user','name');
    res.json({ chefs });
  }catch(err){ res.status(500).json({message: err.message}) }
}
