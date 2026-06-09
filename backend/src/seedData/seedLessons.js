#!/usr/bin/env node
/**
 * Seed Script for Lessons
 * Run this script to populate the database with initial lessons
 * Usage: node seedLessons.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Lesson = require('../models/Lesson');
const lessonsData = require('./lessons');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

const seedLessons = async () => {
  try {
    console.log('\n🌱 Starting to seed lessons...\n');

    // Clear existing lessons (optional)
    await Lesson.deleteMany({});
    console.log('🗑️  Cleared existing lessons');

    // Insert new lessons
    const result = await Lesson.insertMany(lessonsData);
    console.log(`✅ Successfully created ${result.length} lessons!\n`);

    // Display created lessons
    console.log('📚 Created Lessons:');
    console.log('─'.repeat(60));
    result.forEach((lesson, idx) => {
      console.log(`${idx + 1}. ${lesson.title}`);
      console.log(`   Category: ${lesson.category} | Level: ${lesson.level}`);
      console.log(`   Duration: ${lesson.duration} minutes`);
      console.log();
    });

    console.log('─'.repeat(60));
    console.log('\n✅ Seeding completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding lessons:', error.message);
    process.exit(1);
  }
};

// Run the seed
const main = async () => {
  console.log('\n🚀 Lesson Seeding Script\n');
  await connectDB();
  await seedLessons();
};

main();
