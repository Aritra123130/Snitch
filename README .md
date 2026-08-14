# 🛍️ Snitch - Full Stack E-Commerce Platform

Snitch is a modern full-stack e-commerce platform built using the MERN stack. The application provides secure authentication, seller product management, dynamic product variants, shopping cart functionality, image uploads, and role-based access control.

The project follows a modular backend architecture with Controllers, Models, Routes, Middleware, Validators, DAO Layer, and Services for scalability and maintainability.

---

## 🚀 Features

### Authentication & Authorization
- User Registration
- User Login
- Google OAuth Authentication
- JWT Based Authentication
- Protected Routes
- Role Based Access Control (Buyer / Seller)
- Password Hashing using bcrypt

### Product Management
- Seller Product Creation
- Product Image Upload
- Product Variants Support
- Dynamic Product Attributes
- Product Listing
- Product Details View
- Seller Specific Products

### Cart Management
- Add Product to Cart
- Add Product Variant to Cart
- Fetch User Cart
- Increment Cart Item Quantity
- Real-time Cart Price Calculation

### Media Management
- Image Upload using ImageKit
- Multiple Product Images
- Variant-specific Images

### Validation
- Authentication Validation
- Product Validation
- Cart Validation

---

## 🏗️ Project Architecture

```text
Backend
│
├── config
│   └── db.js
│
├── controller
│   ├── auth.controller.js
│   ├── Cart.controller.js
│   └── product.controller.js
│
├── dao
│   └── product.dao.js
│
├── middlewares
│   └── auth.middlewares.js
│
├── models
│   ├── user.model.js
│   ├── product.model.js
│   ├── cart.model.js
│   └── price.schema.js
│
├── router
│   ├── auth.routes.js
│   ├── Cart.routes.js
│   └── product.routes.js
│
├── services
│   └── storage.service.js
│
├── validator
│   ├── auth.validator.js
│   ├── cart.validator.js
│   └── product.validator.js
│
├── app.js
└── server.js
```

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Redux Toolkit
- React Router
- Vite

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## Authentication
- JWT
- Passport.js
- Google OAuth 2.0

## Storage
- ImageKit

## Validation
- Custom Validators

---

# 🔐 Authentication Module

### Available Routes

| Method | Endpoint |
|----------|-----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/google |
| GET | /api/auth/google/callback |
| GET | /api/auth/me |

### Authentication Features

- User Registration
- Login with Email & Password
- Google Sign-In
- JWT Token Generation
- Protected User Endpoints
- Cookie Based Authentication

---

# 👤 User Model

The User model supports both traditional authentication and Google OAuth authentication.

### Fields

```javascript
{
  email,
  contact,
  password,
  fullname,
  role,
  googleId
}
```

### Roles

```text
buyer
seller
```

### Security

- Password Hashing using bcrypt
- Password Comparison Method
- JWT Based Authentication

---

# 📦 Product Module

### Product Routes

| Method | Endpoint |
|----------|-----------|
| POST | /api/product |
| GET | /api/product |
| GET | /api/product/seller |
| GET | /api/product/detail/:id |
| POST | /api/product/:productId/variants |

---

## Product Schema

```javascript
Product
├── title
├── description
├── seller
├── price
├── images
└── variants
```

---

## Product Variant Structure

```javascript
{
   images: [],
   stock,
   attributes,
   price
}
```

### Variant Example

```javascript
{
   size: "M",
   color: "Black"
}
```

---

## Product Features

- Product Creation
- Variant Management
- Dynamic Pricing
- Dynamic Attributes
- Stock Management
- Product Image Upload
- Seller Product Listing

---

# 🖼️ Image Upload Service

The application integrates with ImageKit.

### Features

- Cloud Image Storage
- Product Image Upload
- Variant Image Upload
- Fast CDN Delivery

### Service

```javascript
uploadFile(buffer, fileName, folder)
```

---

# 🛒 Cart Module

### Cart Routes

| Method | Endpoint |
|----------|-----------|
| POST | /api/cart/add/:productId |
| GET | /api/cart |
| PATCH | /api/cart/increment/:productId |
| PATCH | /api/cart/increment/:productId/:variantId |

---

## Cart Schema

```javascript
Cart
├── user
└── items
     ├── product
     ├── variant
     ├── quantity
     └── price
```

---

# ⚡ MongoDB Aggregation Pipeline (getCart Controller)

One of the most important parts of this project is the **Cart Aggregation Pipeline**, which dynamically calculates cart totals while fetching complete product and variant details.

### What the Aggregation Does

#### Step 1: Match User Cart

```javascript
{
  $match:{
    user:ObjectId(user._id)
  }
}
```

Fetches the cart belonging to the logged-in user.

---

#### Step 2: Unwind Cart Items

```javascript
{
  $unwind:"$items"
}
```

Converts cart items array into individual documents.

---

#### Step 3: Product Lookup

```javascript
{
  $lookup:{
    from:"products",
    localField:"items.product",
    foreignField:"_id",
    as:"items.product"
  }
}
```

Joins cart items with the products collection.

---

#### Step 4: Unwind Product Data

```javascript
{
  $unwind:"$items.product"
}
```

Flattens product information.

---

#### Step 5: Unwind Variants

```javascript
{
  $unwind:"$items.product.variants"
}
```

Breaks product variants into separate documents.

---

#### Step 6: Match Selected Variant

```javascript
{
 $expr:{
   $eq:[
      "$items.variant",
      "$items.product.variants._id"
   ]
 }
}
```

Ensures only the selected variant is processed.

---

#### Step 7: Calculate Item Price

```javascript
{
 $addFields:{
   itemPrice:{
      price:
      quantity × variantPrice
   }
 }
}
```

Calculates total price for each cart item.

---

#### Step 8: Group Cart

```javascript
{
 $group:{
    totalprice:{ $sum:"$itemPrice.price" }
 }
}
```

Aggregates all cart items and computes the final cart total.

---

### Benefits of This Aggregation

✅ Single Database Query

✅ Dynamic Variant Pricing

✅ Accurate Total Calculation

✅ Reduced Backend Processing

✅ Optimized Performance

✅ Scalable Cart Management

---

# 🔄 DAO Layer

The project follows DAO (Data Access Object) architecture.

### Example

```javascript
stockOfVariant(productId, variantId)
```

Purpose:

- Retrieves stock for a specific variant.
- Separates database logic from business logic.
- Improves maintainability.

---

# 🧩 Middleware

### authenticateUser

Protects authenticated routes.

### authenticateSeller

Allows access only to seller accounts.

---

# ✅ Validators

### Auth Validator
- Register Validation
- Login Validation

### Product Validator
- Product Creation Validation

### Cart Validator
- Add To Cart Validation
- Increment Quantity Validation

---

# 🌐 API Overview

```text
/api/auth
/api/product
/api/cart
```

---

# ⚙️ Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

---
# 🎨 Frontend Architecture

The frontend is built using React 19 and follows a feature-driven architecture that separates UI, business logic, API communication, routing, and state management.

## Core Technologies

- React 19
- Redux Toolkit
- React Router DOM
- Axios
- Vite
- Tailwind CSS

---

# 🏗️ Architecture Overview

The application follows the following flow:

```text
UI Component
      ↓
Custom Hook
      ↓
Service Layer (Axios)
      ↓
Backend API
      ↓
Redux Store
      ↓
UI Re-render
```

This architecture keeps components clean and moves business logic into reusable hooks.

---

# 📂 Feature-Based Structure

```text
src
│
├── app
│   ├── app.routes.jsx
│   ├── app.store.js
│   └── AppLayout.jsx
│
├── features
│
│   ├── auth
│   ├── Products
│   ├── Cart
│   └── shared
│
└── main.jsx
```

Each feature owns:

- Pages
- Hooks
- Services
- Redux Slice
- Components

This reduces coupling and improves scalability.

---

# 🔐 Authentication Module

Authentication is implemented using:

```text
auth
├── Components
├── hook
├── pages
├── service
└── state
```

### Features

- User Registration
- User Login
- Session Persistence
- Protected Routes
- Seller Authorization
- Buyer Authorization

---

## Authentication Service Layer

`auth.api.js`

Responsible for:

```javascript
register()
login()
getMe()
```

Uses a dedicated Axios instance:

```javascript
axios.create({
  baseURL: "/api/auth",
  withCredentials: true
})
```

---

## Authentication Hook

`useAuth.js`

Encapsulates authentication logic:

```javascript
handleRegister()
handleLogin()
handleGetMe()
```

Responsibilities:

- API communication
- Redux dispatching
- Authentication state synchronization

---

## Authentication State

`auth.slice.js`

Stores:

```javascript
{
  user,
  loading,
  error
}
```

Actions:

```javascript
setUser()
setLoading()
setError()
```

---

# 🛡️ Route Protection

The application uses a reusable:

```jsx
<Protected />
```

component.

Implementation features:

- Authentication checks
- Loading handling
- Role verification
- Route redirection

Example:

```jsx
<Protected role="seller">
    <Dashboard />
</Protected>
```

Supported Roles:

```text
buyer
seller
```

Unauthorized users are redirected automatically.

---

# 📦 Product Module

Product management follows the same layered architecture.

```text
Products
├── hook
├── Pages
├── service
└── state
```

---

## Product Features

### Buyer Features

- View Products
- Browse Catalog
- Product Details
- Variant Selection

### Seller Features

- Create Product
- Seller Dashboard
- Manage Products
- Add Product Variants

---

## Product Hook

`useProduct.js`

Provides:

```javascript
handleCreateProduct()
handleGetSellerProducts()
handleGetAllProducts()
handleGetProductById()
handleAddProductVariant()
```

This keeps product business logic outside UI components.

---

## Product Service Layer

`products.service.js`

Responsible for:

```javascript
createProduct()
getSellerProducts()
getAllProducts()
getProductById()
addProductVariant()
```

Uses:

```javascript
axios.create({
  baseURL: "/api/product",
  withCredentials: true
})
```

---

## Product State

`product.slice.js`

Stores:

```javascript
{
  sellerProducts,
  products
}
```

Actions:

```javascript
setSellerProducts()
setProducts()
```

---

# 🛒 Cart Module

Cart functionality is managed using Redux Toolkit.

Structure:

```text
Cart
├── Hook
├── Pages
├── Service
└── State
```

---

## Cart Features

- Add To Cart
- Fetch Cart
- Increment Quantity
- Variant Aware Cart Items
- Dynamic Cart Updates

---

## Cart Hook

`UseCart.js`

Provides:

```javascript
handleAddItem()
handleGetCart()
handleIncrementCartItem()
```

Responsibilities:

- Cart API interaction
- Redux synchronization
- Optimistic UI updates

---

## Cart Service Layer

`cart.api.js`

Provides:

```javascript
addItem()
getCart()
incrementCartItemApi()
```

Uses:

```javascript
axios.create({
  baseURL: "/api/cart",
  withCredentials: true
})
```

---

## Cart State

`Cart.slice.js`

Stores:

```javascript
{
  items,
  totalPrice,
  currency
}
```

Actions:

```javascript
setCart()
setItems()
addItem()
incrementCartItem()
```

The increment logic supports both:

- Product-based carts
- Product Variant-based carts

---

# 🌐 Routing Architecture

Routing is centralized in:

```javascript
app.routes.jsx
```

The application uses nested routing through:

```jsx
<AppLayout />
```

which provides:

```jsx
<Nav />
<Outlet />
```

for shared layout rendering.

---

## Public Routes

```text
/register
/login
/
/product/:productId
```

---

## Seller Routes

```text
/seller/create-product
/seller/dashboard
/seller/product/:productId
```

Protected via:

```jsx
<Protected role="seller" />
```

---

## Buyer Routes

```text
/cart
```

Protected using authentication checks.

---

# 🗄️ Global State Management

Redux Toolkit store configuration:

```javascript
configureStore({
  reducer: {
      auth,
      product,
      cart
  }
})
```

Store Modules:

```text
auth.slice.js
product.slice.js
Cart.slice.js
```

This provides a single source of truth for:

- Authentication
- Products
- Cart State

---

# 🔄 Frontend Design Pattern

The frontend follows a layered architecture:

```text
Pages
   ↓
Custom Hooks
   ↓
Service Layer
   ↓
Redux Store
   ↓
Backend APIs
```

Benefits:

- Separation of Concerns
- Reusable Business Logic
- Easier Testing
- Cleaner Components
- Better Scalability
- Maintainable Codebase

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/your-username/snitch.git
```

Move into project directory

```bash
cd snitch
```

Install backend dependencies

```bash
npm install
```

Install frontend dependencies

```bash
cd Frontend
npm install
```

Run Backend

```bash
npm run dev
```

Run Frontend

```bash
npm run dev
```

---

# 📈 Future Enhancements


- Payment Gateway Integration


---

# 👨‍💻 Author

**Aritra**

Full Stack MERN Developer

---

# 📄 License

This project is developed for educational and learning purposes.
