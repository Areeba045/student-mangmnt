import express from 'express';
import Routes from './routes/Routes.js'

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/students' , Routes )


app.get('/' , (req, res) => {
    res.send("Backend SMS api is runing")
})

app.listen(PORT , () => {
    console.log(`Server running on port ${PORT}...`)
})