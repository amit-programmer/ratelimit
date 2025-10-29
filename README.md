
# 🚦 Express Rate Limiting Example

This project demonstrates how to use **Express.js** with the **express-rate-limit** middleware to prevent abuse or excessive requests from a single IP address.  
It is a simple implementation for learning or integrating rate limiting in APIs (like login, register, etc.).

---

## 📁 Project Structure

```

ratelimit/
│
├── app.js              # Main application file - sets up Express server and applies rate limiting on routes
├── package.json        # Project metadata and dependencies list
└── node_modules/       # Installed npm packages (auto-generated)

````

---

## ⚙️ Tech Stack

- **Node.js** – JavaScript runtime environment  
- **Express.js** – Web framework for handling HTTP requests  
- **express-rate-limit** – Middleware to limit repeated requests to APIs  

---

## 📦 Installed Packages

To run this project, install the following dependencies:

```bash
npm install express express-rate-limit
````

### 🔹 express

Used to create the server and handle HTTP routes.

### 🔹 express-rate-limit

Used to limit the number of requests a user can make in a given time period to prevent abuse.

---

## 🧠 Purpose of Each File

| File             | Description                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **app.js**       | Contains Express server setup and rate-limiting configuration. Defines the `/api/auth/register` route that uses the limiter. |
| **package.json** | Defines project name, version, scripts, and dependencies required for the project.                                           |

---

## 🚀 How to Run

1. Clone this repository or download the code.


   ```bash
   git clone https://github.com/amit-programmer/ratelimit.git
   ```

2. Open the terminal in your project directory.

3. Run the following command to install all dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node app.js
   ```

5. The server will start on:

   ```
   http://localhost:3000
   ```

---

## 🧩 API Endpoint

### **POST** `/api/auth/register`

Registers a new user (example route).
However, it is protected by a rate limiter.

#### Rate Limit Configuration:

* **Time Window:** 1 minute
* **Max Requests per IP:** 2
* **Response Message after Limit Exceeded:**
  `"Too many requests from this IP, please try again after a minute"`

#### Example Response:

```json
{
  "message": "user registered"
}
```

#### If rate limit exceeded:

```json
{
  "message": "Too many requests from this IP, please try again after a minute"
}
```

---

## 📝 Important Notes

* Rate limiting helps **prevent brute-force attacks** and **API abuse**.
* You can apply `limiter` to specific routes (like `/login`, `/register`) or globally to all routes using `app.use(limiter)`.
* Always tune your `windowMs` and `max` values based on your use case (e.g., 100 requests per 15 minutes for public APIs).

---

## 💡 Example Modification

If you want to apply rate limiting to all routes, you can use:

```js
app.use(limiter);
```

This will protect the entire application.

---

## 👨‍💻 Author

**amit-programmer**
📧 Developer learning modern web technologies with Node.js, Express, and MongoDB.


