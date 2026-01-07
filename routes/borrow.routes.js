import express from 'express'
import {
    createBorrow,
    returnInventory

} from '../controller/borrow.controller'

const app = express ()
app.post("/borrow", createBorrow)
app.post("/return", returnInventory)

export default app