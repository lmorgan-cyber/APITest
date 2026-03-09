//Use template below to get started

require('dotenv').config();

const apiFetch = async () => {
  try {
    const response = await fetch(`    `);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();
    console.log("First Post Title:", data[0]?.title);
  } 
};
require('dotenv').config();
const axios = require('axios');

const API_URL = process.env.API_URL;

async function getPostTitles() {
    try {
        const response = await axios.get(API_URL);

        const posts = response.data;

        // Extract titles
        posts.forEach(post => {
            console.log(post.title);
        });

    } catch (error) {
        console.log("Error retrieving data:", error.message);
    }
}

getPostTitles();
