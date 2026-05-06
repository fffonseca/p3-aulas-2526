const sequelize = require('../config/database');
const User = require('../models/user.model');

async function seedUser() {
  try {
    await sequelize.sync();

    const hashedPassword = await require('bcrypt').hash('123', 10);

    const [user, created] = await User.findOrCreate({
      where: { email: 'admin@admin.pt' },
      defaults: {
        email: 'admin@admin.pt',
        password: hashedPassword
      }
    });

    if (created) {
      console.log('Utilizador criado com sucesso!');
    } else {
      console.log('Utilizador já existe.');
    }
  } catch (error) {
    console.error('Erro ao criar utilizador:', error);
  } finally {
    await sequelize.close();
  }
}

seedUser();