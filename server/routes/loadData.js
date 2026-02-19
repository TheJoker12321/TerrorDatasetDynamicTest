import express from 'express'
import { loadCSV } from '../utils/loadCSV.js'

const PATH = 'data/terrorData.csv'
export const load = express()

load.get('/', async (req, res) => {

    const result = await loadCSV(PATH)
    
    const newData = []

    let index;
    let objData;

    for (let i = 0; i < 50; i++) {

        index = Math.floor(Math.random() * (result.length - i))
        objData = result.splice(index, 1)

        newData.push(objData[0])

    }
    console.log(newData);
    console.log(result.length);
    res.status(200).json({

        result: newData
    })
    
    
})




