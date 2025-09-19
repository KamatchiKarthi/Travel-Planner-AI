const jwt = require('jsonwebtoken');

function createToken(id) {
  try {
    const token = jwt.sign({id}, process.env.SECRET_KEY, {
      expiresIn: '5d',
      algorithm: 'HS256',
    });
    console.log('creating token', token);
    return token;
  } catch (error) {
    console.log('error sigin jwt', error);
    throw new Error('failed to  genreate authentication token');
  }
}

module.exports =  createToken ;
