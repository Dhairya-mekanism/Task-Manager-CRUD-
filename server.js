
const express = require('express');
const app = express();
const mg = require('mongoose');
const dns = require('node:dns');
const cors = require('cors');
dns.setServers(['8.8.8.8', '1.1.1.1']);

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


mg.connect('mongodb+srv://dhairyajsdev_db_user:GqKNd4Pl1IofEs7a@cluster0.iaq9spu.mongodb.net/test')
.then(()=>{console.log("Connected successfully")})
.catch(err => console.log(err));


const userSchema = new mg.Schema({
    userId: Number,
    name: String,
    number: Number,
    email: String
});

const User = mg.model('User', userSchema);

app.post('/users', async (req, res) => {
    const {userId,name, number, email } = req.body;
    const user = new User({userId, name, number, email });
    await user.save();
    res.status(201).json(user);
});

app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.get('/users/:userId', async (req, res) => {
    const user = await User.findOne({userId: Number(req.params.userId)});
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
});

app.put('/users/:userId', async (req, res) => {
    const { name, number, email } = req.body;
    const user = await User.findByIdAndUpdate(req.params.userId, { name, number, email }, { new: true });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
});

app.delete('/users/:userId', async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});