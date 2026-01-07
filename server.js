import express from 'express'
import authRoutes from './routes/auth.routes'
import inventoryRoutes from './routes/inventory.routes'
import borrowRoutes from './routes/borrow.routes'

const app = express()
const port = 2000
app.use(express.json())

app.use('/inventory', authRoutes)
app.use('/inventory', inventoryRoutes)
app.use('/inventory', borrowRoutes)

app.get('/ping' , (req, res) => {
    res.send('pong');
})

app.listen(port, () => {
    console.log("runningan port "+port);
})