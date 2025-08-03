const express = require('express')
const router = express.Router()
const axios = require('axios')

// router.get('/*', async (req, res) => {
//     try {
//         const {data} = await axios.get("https://avaprotocol.org/api"+req._parsedUrl.pathname)
//         return res.json(data);
//     } catch (e) { console.log(e) }
// })

// router.post('/*', async (req, res) => {
//     try {
//         const {data} = await axios.post("https://avaprotocol.org/api"+req._parsedUrl.pathname, req.body)
//         return res.json(data);
//     } catch (e) { console.log(e) }
// })

router.get('/*', async (req, res) => {
    try {
        const {data} = await axios.get("https://api.pictor.network/api"+req._parsedUrl.pathname, req.headers)
        return res.json(data);
    } catch (e) { console.log(e) }
})

router.post('/*', async (req, res) => {
    try {
        const {data} = await axios.post("https://api.pictor.network/api"+req._parsedUrl.pathname, req.body, req.headers)
        return res.json(data);
    } catch (e) { console.log(e) }
})

module.exports = router