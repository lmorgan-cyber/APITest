require('dotenv').config();

const API_URL = process.env.API_URL;

async function apiFetch() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    console.log("First Post Title:", data[0]?.title);

  } catch (error) {
    console.log("Error retrieving data:", error.message);
  }
}

apiFetch();
