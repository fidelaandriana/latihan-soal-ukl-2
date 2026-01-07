import express from 'express'
import {
    addInvetory,
    editInventory,
    getInventorybyId

} from '../controller/inventory.controller.js'

const app = express ()
app.post("", addInvetory)
app.put("/:id", editInventory)
app.get("/:id", getInventorybyId)

export default app