const User = require('../models/User');
const createToken = require('../config/jwt');
const bcrypt = require('bcryptjs');

async function register(req, res) {
  try {
    const { email } = req.body;

    let matchingUser = await User.findOne({ email });

    if (matchingUser) {
      return res.status(400).json({
        succss: false,
        message: 'already account created',
      });
    }

    const account = new User(req.body);
    const result = await account.save();
    console.log(result);
    if (result) {
      const token = createToken(result._id);
      return res.status(201).json({
        succss: true,
        message: 'account created successfully',
        token,
        user: {
          _id: result._id,
          email: result.email,
          name: result.name,
        },
      });
    } else {
      throw new Error('account creation failed');
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      succss: false,
      message: ' something went wrong',
    });
  }
}

async function Login(req, res) {
  const { email, password } = req.body;

  try {
    let MatchingUser = await User.findOne({ email });

    if (!MatchingUser) {
      return res.status(404).json({
        succss: false,
        message: 'account does not exit',
      });
    }

    const isMatch = await bcrypt.compare(password, MatchingUser.password);

    if (!isMatch) {
      return res.status(404).json({
        success: false,
        message: 'invalid credentials',
      });
    }

    const token = createToken(MatchingUser._id);

    return res.status(200).json({
      success: true,
      message: 'signin successflly',
      token,
      user: {
        name: MatchingUser.name,
        email: MatchingUser.email,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'something went wrong',
      error: error.message,
    });
  }
}

module.exports = { register,Login };
