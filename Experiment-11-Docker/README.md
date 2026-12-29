\# Experiment 11: Dockerizing a Node.js and MongoDB Application



\## Aim

To dockerize a Node.js REST API application and connect it with MongoDB.



\## Objectives

\- Understand Docker images, containers and Dockerfiles.

\- Build a Docker image for a Node.js application.

\- Run the application inside a Docker container.

\- Connect the containerized application to MongoDB.



\## Software Requirements

\- Node.js

\- Express.js

\- MongoDB

\- Docker Desktop

\- Visual Studio Code



\## Procedure

1\. Created a Dockerfile in the Experiment-09 REST API project.

2\. Configured the Node.js application using npm start.

3\. Created a .dockerignore file.

4\. Built the Docker image.

5\. Started the Docker container with environment variables.

6\. Connected the application to MongoDB running on the host machine.

7\. Tested the API using a web browser.

8\. Checked container status and stopped the container.



\## Dockerfile

The Dockerfile uses Node.js 22 Alpine as the base image.



\- Sets the working directory to /app.

\- Copies package files.

\- Installs production dependencies.

\- Copies application source code.

\- Exposes port 3000.

\- Starts the application using npm start.



\## Docker Commands



\### Build Docker Image

```powershell

docker build -t fsd-student-api .


## Important Note
The Dockerfile and .dockerignore are located inside the Experiment-09-REST-API folder. Run Docker build commands from that folder.
