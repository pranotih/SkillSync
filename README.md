# SkillSync

SkillSync is a full-stack web application that helps users track skills, set goals, and manage learning resources.  
It is built with **Spring Boot (Backend)** and **React (Frontend)**, following a clean and scalable architecture.  

---

## 🚀 Tech Stack

**Backend**  
- Java 17  
- Spring Boot  
- Spring Data JPA  
- MySQL  
- REST API  

**Frontend**  
- React (Vite or CRA)  
- Axios  
- Tailwind CSS / Bootstrap  
- shadcn/ui (for styled components)  

---

## 📂 Project Structure
\`\`\`
SkillSync/
│── SkillSync-Backend/   # Spring Boot backend
│── SkillSync-Frontend/  # React frontend
\`\`\`

---

## ⚙️ Setup Instructions

### 🔹 Backend (Spring Boot)
1. Navigate to backend folder:
   \`\`\`bash
   cd SkillSync-Backend
   \`\`\`
2. Configure **application.properties** with your MySQL DB credentials:
   \`\`\`properties
   spring.datasource.url=jdbc:mysql://localhost:3306/skillsync
   spring.datasource.username=root
   spring.datasource.password=yourpassword
   spring.jpa.hibernate.ddl-auto=update
   \`\`\`
3. Build & run:
   \`\`\`bash
   mvn spring-boot:run
   \`\`\`
   Backend will start on: **http://localhost:8080**

---

### 🔹 Frontend (React)
1. Navigate to frontend folder:
   \`\`\`bash
   cd SkillSync-Frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start app:
   \`\`\`bash
   npm start
   \`\`\`
   Frontend will start on: **http://localhost:3000**

---

## 🔑 Features
- 👤 User Authentication (Login/Register)  
- 🏆 Manage Skills & Goals  
- 📚 Track Courses & Resources  
- 📊 Dashboard with progress tracking  
- 🎯 Admin & User roles  

---

## 🤝 Contributing
Pull requests are welcome!  
For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License
This project is licensed under the MIT License.
