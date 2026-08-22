const User = require('../Models/users');
const bcrypt = require('bcryptjs');

// create a new user
exports.createUser = async (req, res) => {
    try {
        //request body validation
        const { name, email, password, gender, hasAdminaccess, phone, role } = req.body;


        if (!name || !email || !password || !gender || !hasAdminaccess === undefined || !phone) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
    
        //email check if user already exists
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        //phone number check if user already exists
        const existingPhone = await User.findOne({ phone: phone });
        if (existingPhone) {
            return res.status(400).json({ message: 'Phone number already exists' });
        }
        //encrypt password before saving to database
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //create new user
        const user = new User({
            name: name,
            email: email,
            password: hashedPassword,
            gender: gender,
            phone: phone,
            role: role || 'salesperson', // default role is 'salesperson'
            hasAdminaccess: hasAdminaccess || false, // default is false if not provided
            
        });
        await user.save();
        res.status(201).json({ message: 'User created successfully', user });
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
};

//login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        //check if user exists
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        //check if password is correct
        const ispasswordvalid = await bcrypt.compare(password, user.password);
        if (!ispasswordvalid) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        //generate a token for the user
        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: user._id, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: 'Login successful', token });
    }
    catch (error) {
        res.status(500).json({ message: 'Error logging in user', error: error.message });
    }
};
