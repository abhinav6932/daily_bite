import mongoose from 'mongoose';
import dotenv from 'dotenv';
import FoodItem from './models/FoodItem.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    try {
      const itemData = {
        name: "Paneer Tikka",
        title: "Paneer Tikka",
        category: "Special",
        price: "199",
        isAvailable: "true"
      };
      
      const item = await FoodItem.create(itemData);
      console.log('SUCCESS:', item);
    } catch(err) {
      console.log('ERROR:', err);
    }
    process.exit(0);
  });
