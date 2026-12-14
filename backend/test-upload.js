import fs from 'fs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        const admin = await User.findOne({role: 'admin'});
        const token = jwt.sign({ id: admin._id, role: 'admin' }, process.env.JWT_SECRET);
        
        fs.writeFileSync('dummy.jpg', 'fake image data');
        const fileData = fs.readFileSync('dummy.jpg');
        
        const data = new FormData();
        data.append('name', 'Paneer Tikka Test File');
        data.append('category', 'Special');
        data.append('price', '199');
        data.append('isAvailable', 'true');
        
        const blob = new Blob([fileData], { type: 'image/jpeg' });
        data.append('image', blob, 'dummy.jpg');
        
        const r = await fetch('http://localhost:3000/api/admin/menu', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: data
        });
        
        const txt = await r.text();
        console.log("HTTP STATUS:", r.status);
        console.log("RESPONSE DATA:", txt);
        
    } catch (e) {
        console.error("SCRIPT ERROR:", e);
    }
    process.exit(0);
});
