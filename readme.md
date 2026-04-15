<h1 align="center">🛒 Product Management Web App</h1>

<p align="center">
  <b>Node.js • Express • EJS • Middleware • Authentication</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js">
  <img src="https://img.shields.io/badge/Express.js-Framework-black">
  <img src="https://img.shields.io/badge/EJS-Template-orange">
  <img src="https://img.shields.io/badge/Security-Rate%20Limit-red">
</p>

<hr/>

<hr/>

<h2>📖 Overview</h2>

<p>
This project is a full-featured <b>web application for product management</b> built using 
<b>Node.js and Express.js</b>.
</p>

<p>
It demonstrates modern backend development concepts including:
</p>

<ul>
  <li>Authentication with session & environment variables</li>
  <li>Middleware-based architecture</li>
  <li>Form handling and validation</li>
  <li>File upload processing</li>
  <li>Dynamic UI rendering with view engines</li>
</ul>

<hr/>

<h2>✨ Features</h2>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ User authentication (Login system)
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Product CRUD (Create, Read, Update, Delete)
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Upload product images
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Input validation using middleware
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Rate limiting for security (anti-DDOS)
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Toast notifications & modal confirmations
</div>

<hr/>

<h2>🔐 Authentication</h2>

<ul>
  <li>Users must log in before accessing the system</li>
  <li>Credentials are stored using <b>environment variables</b></li>
  <li>Session is used to maintain login state</li>
</ul>

<h4>📍 Routes</h4>
<ul>
  <li><b>GET /login</b> → Display login form</li>
  <li><b>POST /login</b> → Process login</li>
</ul>

<h4>✔ Behavior</h4>
<ul>
  <li>Invalid login → error message displayed</li>
  <li>Successful login → redirect to homepage</li>
  <li>Unauthorized access → redirect to login</li>
</ul>

<hr/>

<h2>🏠 Home Page</h2>

<ul>
  <li>Displays list of products in table format</li>
  <li>Accessible only after login</li>
</ul>

<hr/>

<h2>📦 Product Features</h2>

<h3>📄 Product Detail</h3>

<ul>
  <li><b>GET /:id</b></li>
  <li>Display full product information:</li>
</ul>

<ul>
  <li>Product code</li>
  <li>Name</li>
  <li>Price</li>
  <li>Image</li>
  <li>Description</li>
</ul>

<p>
Invalid ID → show error or redirect
</p>

<hr/>

<h3>➕ Add Product</h3>

<ul>
  <li><b>GET /add</b> → Display form</li>
  <li><b>POST /add</b> → Handle submission</li>
</ul>

<h4>✔ Features</h4>
<ul>
  <li>Upload product image</li>
  <li>Validate input fields</li>
  <li>Show success notification (toast)</li>
  <li>Redirect to homepage after success</li>
</ul>

<hr/>

<h3>✏️ Edit Product</h3>

<ul>
  <li><b>GET /edit/:id</b> → Show existing data</li>
  <li><b>POST /edit/:id</b> → Update product</li>
</ul>

<h4>✔ Behavior</h4>
<ul>
  <li>Validate input</li>
  <li>Handle invalid ID</li>
  <li>Show success toast after update</li>
</ul>

<hr/>

<h3>🗑️ Delete Product</h3>

<ul>
  <li><b>POST /delete</b></li>
</ul>

<h4>✔ Features</h4>
<ul>
  <li>Confirmation modal before delete</li>
  <li>AJAX / Fetch request (no page reload)</li>
  <li>Show result notification</li>
</ul>

<hr/>

<h2>⚙️ Middleware Usage</h2>

<ul>
  <li>Body parsing (JSON, URL-encoded)</li>
  <li>File upload handling (multipart/form-data)</li>
  <li>Cookie parsing</li>
  <li>Session management</li>
  <li>Input validation</li>
  <li>Rate limiting</li>
</ul>

<hr/>

<h2>📁 File Upload</h2>

<ul>
  <li>Upload product images</li>
  <li>Limit file type (e.g. jpg, png)</li>
  <li>Limit file size</li>
</ul>

<hr/>

<h2>🧠 Data Handling</h2>

<ul>
  <li>Data stored in memory (no database)</li>
  <li>Dynamic rendering using view engine</li>
</ul>

<hr/>

<h2>🎨 View Engine</h2>

<ul>
  <li>Uses <b>EJS</b> for rendering UI</li>
  <li>Supports dynamic data binding</li>
</ul>

<hr/>

<h2>🚫 Error Handling</h2>

<ul>
  <li>Unknown routes → redirect to <b>/error</b></li>
  <li>Display <b>404 Not Found</b> page</li>
</ul>

<hr/>

<h2>🛡️ Security</h2>

<ul>
  <li>Rate limiting to prevent abuse</li>
  <li>Input validation for all forms</li>
  <li>File upload restrictions</li>
</ul>

<hr/>

<h2>🚀 How to Run</h2>

<ol>
  <li>Install Node.js</li>
  <li>Install dependencies:</li>
</ol>

<pre>
npm install
</pre>

<ol start="3">
  <li>Create <b>.env</b> file:</li>
</ol>

<pre>
USERNAME=admin
PASSWORD=123456
</pre>

<ol start="4">
  <li>Start server:</li>
</ol>

<pre>
npm start
</pre>

<ol start="5">
  <li>Open browser:</li>
</ol>

<pre>
http://localhost:8080
</pre>

<hr/>

<h2>💡 Key Concepts</h2>

<ul>
  <li>Express.js routing</li>
  <li>Middleware architecture</li>
  <li>Session-based authentication</li>
  <li>Form handling (multipart, JSON, URL-encoded)</li>
  <li>Environment variables</li>
</ul>

<hr/>

<h2>👨‍💻 Author</h2>

<p>
<b>Name:</b> Phat <br/>
<b>Project:</b> Product Management Web App  
</p>

<hr/>

<p align="center">
  🚀 Built with Express.js for modern web development
</p>