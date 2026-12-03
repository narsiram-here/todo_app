const auth = require("express").Router()
const userAdd = require("../controller/UserAdd.js")

auth.post("/signup", userAdd.signUp)
auth.post("/login", userAdd.logIn)

module.exports = auth