const mongoose = require('mongoose');
const dotenv = require('dotenv');
const users = require('./data/users');
const destinations = require('./data/destinations');
const User = require('./models/User');
const Destination = require('./models/Destination');
const Booking = require('./models/Booking');
const Review = require('./models/Review');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Booking.deleteMany();
        await Review.deleteMany();
        await Destination.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany(users);
        const adminUser = createdUsers[0]._id;

        const sampleDestinations = destinations.map((destination) => {
            return { ...destination, user: adminUser };
        });

        await Destination.insertMany(sampleDestinations);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Booking.deleteMany();
        await Review.deleteMany();
        await Destination.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    (async () => {
        await connectDB();
        destroyData();
    })();
} else {
    (async () => {
        await connectDB();
        importData();
    })();
}
