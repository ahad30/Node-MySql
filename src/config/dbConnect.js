
import sequelize from '../model/db.js';

export const setup = async () => {
  try {
 
    await sequelize.authenticate();
    console.log('Database connected...');

    await sequelize.sync({ force: false }); // Sync all models
    console.log('Database & tables created!');
    return sequelize;
  } catch (error) {
    console.error('Error setting up database:', error);
    throw error;
  }
};