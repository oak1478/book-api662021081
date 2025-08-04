const express = require('express'); 
const cors = require('cors'); 
require('dotenv').config();
 
const app = express(); 

const bookRoutes = require('./routes/bookRoutes');

app.use(cors()); 
app.use(express.json());

app.use('/api/books', bookRoutes);

const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`); 
}); 