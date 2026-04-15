const express = require('express')
const bodyParser = require('body-parser')
const multer = require('multer')
const emailValidator = require('email-validator')
const rateLimit = require('express-rate-limit')
const session = require('express-session')
const app = express()

app.use('/uploads', express.static('uploads'));

// Dummy in-memory storage
let products = []
let productId = 1

// Environment variables for login
const USERNAME = process.env.ADMIN_USER || 'admin@gmail.com'
const PASSWORD = process.env.ADMIN_PASS || '123456'

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Folder to store uploaded files
    },
    filename: (req, file, cb) => {
        // Preserve original filename and append a timestamp to avoid conflicts
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, callback) => {
        if (file.mimetype.startsWith('image/')) {
            callback(null, true); // Allow image upload
        } else {
            callback(null, false); // Reject non-image files
        }
    },
    limits: { fileSize: 500000 } // 500 KB max
});

// Middleware configurations
app.set('view engine', 'ejs')
app.use(bodyParser.urlencoded({ extended: false }))
app.use(session({ secret: 'secret-key', saveUninitialized: true, resave: false }))

// Rate limiting middleware
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later."
})
app.use(limiter)

// Route protection middleware
const isAuthenticated = (req, res, next) => {
    if (req.session.loggedIn) {
        next()
    } else {
        res.redirect('/login')
    }
}

// Routes

// Login GET
app.get('/login', (req, res) => {
    res.render('login', { email: '', password: '', errorMessage: '' })
})

// Login POST
app.post('/login', (req, res) => {
    let { email, password } = req.body
    let error = ''
    if (!email) {
        error = 'Vui lòng nhập email'
    } else if (!emailValidator.validate(email)) {
        error = 'Email không đúng định dạng'
    } else if (!password) {
        error = 'Vui lòng nhập mật khẩu'
    } else if (password.length < 6) {
        error = 'Mật khẩu phải có từ 6 ký tự'
    } else if (email !== USERNAME || password !== PASSWORD) {
        error = 'Sai email hoặc mật khẩu'
    }

    if (error) {
        res.render('login', { errorMessage: error, email, password })
    } else {
        req.session.loggedIn = true
        res.redirect('/')
    }
})

// Homepage: Product list
app.get('/', isAuthenticated, (req, res) => {
    res.render('index', { products })
})

// Product detail
app.get('/products/:id', isAuthenticated, (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id))
    if (!product) {
        res.status(404).send('Sản phẩm không tồn tại')
    } else {
        res.render('product', { product })
    }
})

// Add Product GET
app.get('/add', isAuthenticated, (req, res) => {
    res.render('add')
})

// Add Product POST
app.post('/add', isAuthenticated, upload.single('image'), (req, res) => {
    const { name, price, desc } = req.body
    const image = req.file

    if (!name || !price || !desc || !image) {
        res.status(400).send('Vui lòng điền đầy đủ thông tin và tải lên hình ảnh hợp lệ')
    } else {
        const product = { id: productId++, name, price, desc, image: image.filename }
        products.push(product)
        res.redirect('/')
    }
})

// Edit Product GET
app.get('/edit/:id', isAuthenticated, (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id))
    if (!product) {
        res.status(404).send('Sản phẩm không tồn tại')
    } else {
        res.render('edit', { product })
    }
})

// Edit Product POST
app.post('/edit/:id', isAuthenticated, upload.single('image'), (req, res) => {
    const { name, price, description } = req.body
    const image = req.file
    const product = products.find(p => p.id === parseInt(req.params.id))

    if (!product) {
        res.status(404).send('Sản phẩm không tồn tại')
    } else {
        product.name = name || product.name
        product.price = price || product.price
        product.description = description || product.description
        if (image) product.image = image.filename
        res.redirect('/')
    }
})

// Delete Product POST
app.post('/delete/:id', isAuthenticated, (req, res) => {
    console.log(req.params.id)
    products = products.filter(p => p.id !== parseInt(req.params.id))
    console.log(products)
    res.json({ message: 'Xóa sản phẩm thành công' })
})

// 404 Page
app.use((req, res) => {
    res.status(404).render('error', { title: "Trang không tồn tại", message: "Không tìm trang bạn đang truy cập" })
})

// Server
app.listen(8080, () => console.log('Server running at http://localhost:8080'))
