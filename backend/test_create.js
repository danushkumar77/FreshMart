const axios = require('axios');

async function testCreateProduct() {
  try {
    // 1. Login to get token
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@gmail.com',
      password: '12345'
    });
    const token = loginRes.data.token;
    console.log("Logged in successfully, token received.");

    // 2. Create product
    const productData = {
      name: 'Curd',
      price: '40',
      category: 'Dairy',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777',
      description: 'Curd',
      stock: '10',
      discount: ''
    };

    const createRes = await axios.post('http://localhost:5000/api/products', productData, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Product created successfully:", createRes.data);
  } catch (error) {
    console.error("Error creating product:");
    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }
  }
}

testCreateProduct();
