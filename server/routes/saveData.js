import express from 'express'
import fs from 'fs'

const PATH = 'data/scoresGame.json'
export const save = express()


save.post('/', async (req, res) => {

    console.log(req.body);
    

    const { score } = req.body


    const dataScore = JSON.parse(await fs.promises.readFile(PATH, 'utf-8'))
    console.log(dataScore);
    
    dataScore['player'] += score
    await fs.promises.writeFile(PATH, JSON.stringify(dataScore))

    res.status(201).json({

        message: 'score stored successfully'
    })
    

})