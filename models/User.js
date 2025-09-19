// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const Userschema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
//     preference: {
//       budget: String,
//       interests: [String],
//     },
//   },
//   { timestamps: true }
// );

// Userschema.pre('save', async function (next) {
//   if (!this.isModified('password')) {
//     console.log('passwaord not modifed');
//     return next();
//   }
//   try {
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
//   } catch (error) {
//     next(error);
//   }
// });

// module.exports = mongoose.model('Users', Userschema);
