# TeamAssignment

## Overview
SkillBridge is an app that enables student connection, building a community of students who can exchange their knowledge and help each other develop new skills.

## Setup instructions

## API documentation
Our project works on the backend at http://localhost:8080 locally. We used the POST methods for authentication and two approaches which were /api/auth/register which registers a new account and /api/auth/login which allows the user to log in to that said account they are registered under. We also have GET/POST/PUT/DELETE methods for our skills which are as follows;  get/api/skills which allows you to view all available skills, get/api/skill/mine view the logged in users skills, post/api/skills which creates a skill, get/api/skills/:id view a specific skill, put/api/skills/:id updates a skill, delete/api/skills:id which deletes a skill.  

Our only public endpoints are post/api/auth/register, post/api/auth/login, and get/api/skills. All of the other endpoints are protected and require a Bearer token in the Authorization header. The API uses input validation, password hashing, JWT authentication and HTTP status codes to handle errors and unauthorized requests. 

## User roles
Guest/Unauthenticated: Can view home page with available posted skills, about page, and login/register pages.<br>
Member: Can view own posted skills, view requests for own skills/requests sent for other skills, share a skill, and find other skills posted.

## Workflows
Main Workflow
1. Registration: students create accounts using their name, email, and password 

2. Login: students can log into their account once they register succesfully and are verified through the auth register 

3. Browse Skills: students view the skills shared by other users 

4. Share Skills: logged in users only can create skills and share their listings as well as delete them.  

5. Skills requests: Students can request help and connect with other students by seeing their shared skills.  
Database Workflow
1. Users: this stores all of the registered users and their hashed password

2. Users skills: this stores each users skill according to their user id as well as what the skill id

3. Skills request: this stores each request made by any registered user and their skill as well as their request id 

## AI assistance disclosure
For most of us, we used Claude and Gemini to help troubleshoot backend issues and things we weren't necessarily taught, like deployment and rendering. Very specific issues such as the middleware authentication endpoints were created after several questions from Gemini and we used that to help build off of our own code and make it personal to our project.  