import mongoose from 'mongoose';
import fs from 'fs';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Order from './models/Order.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected for Migration.');
    
    let rawData;
    try {
      rawData = fs.readFileSync(path.join(__dirname, 'order.json'), 'utf8');
    } catch (e) {
      console.log('order.json not found from:', __dirname);
      process.exit(1);
    }
    
    const orders = JSON.parse(rawData);
    
    let inserted = 0;
    let skipped = 0;
    
    for(let o of orders) {
      if (!o.order_id) continue;
      
      const exists = await Order.findOne({ order_id: o.order_id });
      
      if(!exists) {
        const originalDate = new Date(o.created_at * 1000);
        
        const newOrder = new Order({
          order_id: o.order_id,
          amount: o.amount,
          currency: o.currency,
          status: o.status,
          payment_id: o.payment_id,
          created_at: o.created_at, // legacy numeric
          createdAt: originalDate, // Mongoose native DateTime used in timeframe grouping
          customer: o.customer,
          items: o.items
        });
        
        await newOrder.save();
        inserted++;
      } else {
        skipped++;
      }
    }
    
    console.log(`Successfully migrated ${inserted} legacy orders into MongoDB. (Skipped ${skipped} duplicates)`);
    process.exit(0);
  })
  .catch(err => {
    console.error('Migration failed:', err);
    process.exit(1);
  });
