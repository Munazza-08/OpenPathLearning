# OpenPath – Inclusive Learning Access Platform

### Make learning resources easier to find, access and complete.

OpenPath is an inclusive digital learning platform designed to help learners discover educational resources based on their preferred language, learning level, topics and internet connectivity.

The platform provides a structured environment where content contributors can submit educational resources, content reviewers can review and approve submissions, and learners can discover, bookmark and track their learning activities.

---

## 📌 Problem Statement

Learners with different connectivity, language, device and accessibility needs may struggle to discover educational resources that match their requirements. Resource quality and accessibility information are often unclear.

OpenPath aims to simplify learning-resource discovery through preference-based filtering, structured resource submissions and a reviewer-based approval workflow.

## 🎯 Project Objectives

- Improve access to curated educational resources.
- Help learners discover resources matching their language and learning level.
- Support learners with limited internet connectivity.
- Provide a structured resource submission and review process.
- Enable learners to bookmark resources and track learning activity.
- Improve transparency through resource status and notifications.

## 👥 User Roles

OpenPath supports three primary user roles.

### 1. Learner

- Register and log in.
- Manage learning profile.
- Set preferred language and learning level.
- Select preferred learning topics.
- Browse and search learning resources.
- Filter resources based on learning preferences.
- Bookmark learning resources.
- Track resource access and learning progress.
- View dashboard and notifications.

### 2. Content Contributor

- Access contributor dashboard.
- Submit educational resources.
- Provide resource details such as title, topic, language and learning level.
- Upload resource files or provide external URLs.
- Specify resource size and minimum internet speed.
- Manage eligible submitted resources.
- Track submission status.
- Receive reviewer notifications.

### 3. Content Reviewer

- Access reviewer dashboard.
- View pending resource submissions.
- Inspect submitted resource details.
- Approve learning resources.
- Request changes from contributors.
- Reject unsuitable submissions.
- View review history.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Java 17+, Spring Boot 3.x |
| API Development | Spring Web, REST APIs |
| ORM | Hibernate |
| Persistence | Spring Data JPA |
| Database | MySQL |
| Security | Spring Security |
| Password Security | BCrypt |
| Validation | Jakarta Bean Validation |
| API Testing | Postman |
| Build Tool | Maven |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

OpenPath follows a layered architecture to separate frontend interaction, backend business logic and database operations.

```text
             REACT FRONTEND
                   |
                   |
              AXIOS / HTTP
                   |
                   |
            SPRING SECURITY
                   |
                   |
             REST CONTROLLERS
                   |
                   |
                DTOs
                   |
                   |
             SERVICE LAYER
                   |
                   |
            REPOSITORY LAYER
                   |
                   |
           SPRING DATA JPA
                   |
                   |
              HIBERNATE
                   |
                   |
              MYSQL DB
             LearningPlatform
```

### Backend Architecture

- **Controller Layer:** Handles incoming REST API requests and responses.
- **DTO Layer:** Transfers request and response data.
- **Service Layer:** Contains application business logic.
- **Repository Layer:** Handles database operations using Spring Data JPA.
- **Entity Layer:** Represents relational database tables.
- **Security Layer:** Handles authentication and role-based authorization.

---

## 🗄️ Database Design

**Database Name:** `LearningPlatform`

The documented database design contains nine relational tables.

| No. | Table | Purpose |
|---|---|---|
| 1 | users | Stores user accounts and roles |
| 2 | topics | Stores learning topics |
| 3 | learner_preferences | Stores learner preferences |
| 4 | learner_preferred_topics | Maps learners to preferred topics |
| 5 | resources | Stores educational resources |
| 6 | notifications | Stores user notifications |
| 7 | watch_history | Tracks resource access and progress |
| 8 | bookmarks | Stores bookmarked resources |
| 9 | reviews | Stores reviewer decisions and comments |

### Database Relationships

- Users → Learner Preferences: One-to-One.
- Learner Preferences → Learner Preferred Topics: One-to-Many.
- Topics → Learner Preferred Topics: One-to-Many.
- Topics → Resources: One-to-Many.
- Users → Resources: One-to-Many through contributor relationship.
- Users → Notifications: One-to-Many.
- Resources → Notifications: One-to-Many.
- Users → Watch History: One-to-Many.
- Resources → Watch History: One-to-Many.
- Users → Bookmarks: One-to-Many.
- Resources → Bookmarks: One-to-Many.
- Users → Reviews: One-to-Many.
- Resources → Reviews: One-to-Many.

The `learner_preferred_topics` table handles the many-to-many association between learner preferences and learning topics.

---

## 🔄 Application Workflow

### Resource Submission and Review Workflow

```text
Contributor Login
       |
       v
Contributor Dashboard
       |
       v
Submit Learning Resource
       |
       v
Resource Saved in Database
       |
       v
  PENDING_REVIEW
       |
       v
Reviewer Dashboard
       |
       v
  Reviewer Decision
       |
       +-------------------+
       |         |         |
       v         v         v
    APPROVE   REQUEST    REJECT
       |      CHANGES       |
       v         |          v
   PUBLISHED     v       REJECTED
             CHANGES_REQUESTED
       |
       v
Contributor Notification
       |
       v
Published Resource Available
       |
       v
Learner Resource Discovery
```

### Learner Workflow

```text
Learner Registration / Login
             |
             v
       Learner Dashboard
             |
             v
      Set Preferences
             |
             v
     Select Learning Topics
             |
             v
      Discover Resources
             |
             v
       Apply Filters
             |
             v
       View Resource
             |
             v
      Bookmark Resource
             |
             v
      Access Learning Material
             |
             v
       Track Learning Activity
             |
             v
       View Dashboard
```

---

## 🔌 Backend API Modules

The backend provides role-specific REST API modules.

### Authentication Module
- User registration.
- User login.
- Authentication and authorization.

### Learner Module
- Learner dashboard.
- Profile management.
- Learning preference management.
- Topic discovery.
- Resource discovery.
- Resource filtering.
- Resource details.
- Bookmark management.
- Watch history and progress.
- Notification management.

### Contributor Module
- Contributor dashboard.
- Resource submission.
- Resource listing.
- Resource details.
- Resource management.
- Profile management.
- Notification management.

### Reviewer Module
- Reviewer dashboard.
- Pending resource listing.
- Resource details.
- Resource approval.
- Change requests.
- Resource rejection.
- Review history.

All protected operations are handled through Spring Security and role-based authorization.

---

## 🔐 Security

OpenPath uses Spring Security to protect backend resources.

Security features include:

- User authentication.
- Role-based access control.
- Password hashing using BCrypt.
- Protected REST API endpoints.
- CSRF protection for session-based requests.
- Server-side authorization checks.

The current authentication implementation uses Spring Security sessions. JWT authentication is part of the original technical specification but should not be considered implemented unless the JWT integration is completed.

---

## 📂 Project Structure

The project is organized into separate frontend and backend modules.

```text
OpenPath/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/sample/openpath/
│   │       │       ├── controllers/
│   │       │       ├── services/
│   │       │       ├── repositories/
│   │       │       ├── models/
│   │       │       ├── dto/
│   │       │       ├── security/
│   │       │       └── OpenPathApplication.java
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
└── README.md
```

*Note: This is a logical example of the project structure. Adjust directory names to match the actual repository.*

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Java JDK 17 or above.
- Spring Tool Suite (STS) or Eclipse.
- Maven.
- MySQL Server.
- MySQL Workbench.
- Node.js and npm.
- Postman.
- Git.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd OpenPath
```

### 2. Database Setup

Open MySQL Workbench.

Create the database:

```sql
CREATE DATABASE LearningPlatform;
```

Ensure that the required tables and relationships are created using the project's database schema or JPA entity configuration.

### 3. Backend Configuration

Open the backend project in Spring Tool Suite.

Configure database credentials in `application.properties`.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/LearningPlatform
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Set the database credentials through environment variables.

Do not commit passwords, JWT secrets or other sensitive information to GitHub.

### 4. Run the Backend

Using Maven:

```bash
mvn clean install
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will run on:

```text
http://localhost:8080
```

### 5. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The Vite development server generally runs at:

```text
http://localhost:5173
```

The frontend API integration and backend CORS configuration must be completed for full end-to-end functionality.

---

## 🧪 Testing

Postman is used to test backend REST API operations.

Important test scenarios include:

- User registration and login.
- Invalid login credentials.
- Role-based endpoint access.
- Resource submission.
- Resource approval.
- Requesting resource changes.
- Resource rejection.
- Learner preference management.
- Resource discovery and filtering.
- Bookmark management.
- Watch history.
- Notification retrieval.
- Dashboard responses.

Expected HTTP responses include:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 400 | Invalid request |
| 401 | Unauthenticated |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Conflicting operation |

---

## 🌍 SDG Alignment

OpenPath contributes to the objectives of:

**SDG 4 – Quality Education**

Promotes improved access to educational resources through language-aware and connectivity-aware discovery.

**SDG 10 – Reduced Inequalities**

Supports learners with different access conditions by helping them discover suitable educational materials.

The platform measures actual application activity, including published resources, language availability, bookmarks and learning activity. These metrics should not be interpreted as proof of educational achievement or societal impact.

---

## 🚀 Future Enhancements

- JWT-based authentication.
- Complete frontend and backend integration.
- Advanced accessibility verification.
- Learning path creation and enrollment.
- Prerequisite-based learning paths.
- Advanced analytics and report exports.
- Rule-based learning recommendations.
- Email reminders for learners.
- Improved low-bandwidth resource delivery.

---

## 👩‍💻 Development Team

**Project:** OpenPath – Inclusive Learning Access Platform

**Domain:** Inclusive Education and Accessible Digital Learning.

**Backend:** Java, Spring Boot, Spring Security, Spring Data JPA, Hibernate and MySQL.

**Frontend:** React.js and Vite.

---

## 📄 License

This project is developed for educational and academic purposes.
