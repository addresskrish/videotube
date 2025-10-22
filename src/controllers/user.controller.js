import {asyncHandler} from '../utils/asyncHandler.js'

const resgisterUser = asyncHandler( async (req, res) => {
    // res.status(200).json({
    //     meassage: 'ok'
    // })
    res.send('<h1>hello world!</h1>')
})

export {resgisterUser}