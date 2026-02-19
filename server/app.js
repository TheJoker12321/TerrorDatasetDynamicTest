import express from 'express';
import  cors  from 'cors'
import 'dotenv/config'
import { load } from './routes/loadData.js';
import { save } from './routes/saveData.js';


const app = express()
app.use(cors())
app.use(express.json())
app.use('/loadCSV', load)
app.use('/saveData', save)


app.listen(process.env.PORT || 3000, () => {

    console.log(`start running server on port: http://localhost:${process.env.PORT || 3000}`);
    
})