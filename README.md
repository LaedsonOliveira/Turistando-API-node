# Turistando-API

> REST API for user management and authentication, built with Node.js and Express.

---

## 🚀 Technologies Used

- Node.js  


## 📂 Project Structure

```bash
src/
 ├── controllers/
 ├── services/
      └──
 ├── repositories/
 ├── routes/
 ├── config/
 ├── index.ts
 └── server.ts
```

> Layered Architecture.

---

## ⚙️ Prerequisites

Before you begin, make sure you have installed:

- Node.js (version 20 or higher)
- npm or yarn

---

## 🔧 Installation

```bash
# Clone the repository
git https://github.com/LaedsonOliveira/Turistando-API-node.git

# Enter the project folder
cd project-name

# Install dependencies
npm install
```

---

## ▶️ Running the Project

### Development environment

```bash
npm run start:dev
```

### Production environment

```bash
npm run start:dist
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000

```

> ⚠️ Never commit the `.env` file to the repository.

---

## 📡 API Routes (example)

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/list | Tourist Cities |
| GET | /api/places?p=Pernambuco | Filter tourist cities per state |
| GET | /api/tourist-attractions?c=Salvador | Tourist Atractions in city |

---

## 📄 Documentation

- Swagger: http://localhost:3000/api-docs  
- Postman / Insomnia (collection available)

---

## 🛠️ Future Improvements

- [ ] Implement JWT authentication  
- [ ] Add automated tests  
- [ ] Production deployment  
- [ ] Rate limiting  

---

## 👨‍💻 Author

**Laedson Oliveira**  
📍 Brazil  
💻 Systems Analysis and Development Student | Backend  

- GitHub: https://github.com/LaedsonOliveira 
- LinkedIn: https://www.linkedin.com/in/laedson-oliveira-dev/  

---

## 📜 License

This project is licensed under the MIT License.  
See the `LICENSE` file for more details.
