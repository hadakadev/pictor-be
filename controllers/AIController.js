const express = require('express')
const router = express.Router()
const axios = require('axios')

router.get('/*', async (req, res) => {
    try {
        const {data} = await axios.get("https://seu6wqtr.apicdn.sanity.io"+req._parsedUrl.pathname)
        return res.json(data);
    } catch (e) { console.log(e) }
})

router.post('/*', async (req, res) => {
    try {
        const {data} = await axios.post("https://seu6wqtr.apicdn.sanity.io"+req._parsedUrl.pathname, req.body)
        return res.json(data);
    } catch (e) { console.log(e) }
})

module.exports = router