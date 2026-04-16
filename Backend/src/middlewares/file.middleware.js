const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),     // we are using here memory storage bcz we store temporary file
    limits: {
        fileSize: 3 * 1024 * 1023        // it means 3MB
    }
})


module.exports = upload
