Academic Management System – SQL Project
User Story

As a user of an academic institution:

Design and implement a relational database to manage students, teachers, courses, and enrollments.

Apply SQL concepts including DDL, DML, DQL, DCL, and TCL.

Perform analytical queries using JOIN, GROUP BY, HAVING, subqueries, and views.

Manage permissions and transactions to ensure data integrity and security.

Database Name

gestion_academica_universidad

Database Design

The system includes four main tables:

Students (estudiantes)

id_estudiante (PK, AUTO_INCREMENT)

nombre_completo

correo_electronico (UNIQUE)

genero

identificacion (UNIQUE)

carrera

fecha_nacimiento

fecha_ingreso

estado_academico (added later with ALTER TABLE)

Teachers (docentes)

id_docente (PK, AUTO_INCREMENT)

nombre_completo

correo_institucional (UNIQUE)

departamento_academico

anios_experiencia

Courses (cursos)

id_curso (PK, AUTO_INCREMENT)

nombre

codigo (UNIQUE)

creditos

semestre

id_docente (FK → docentes)

Relationship:

One teacher can teach multiple courses (1:N).

4Enrollments (inscripciones)

id_inscripcion (PK, AUTO_INCREMENT)

id_estudiante (FK → estudiantes)

id_curso (FK → cursos)

fecha_inscripcion

calificacion_final

Relationship:

One student can enroll in multiple courses.

One course can have multiple students.

Constraints Used

PRIMARY KEY

FOREIGN KEY

NOT NULL

UNIQUE

CHECK

ON DELETE CASCADE

ON DELETE SET NULL

Queries Implemented
Basic Queries

List students with their enrolled courses (JOIN)

Courses taught by teachers with more than 5 years of experience

Average grade per course (GROUP BY + AVG)

Students enrolled in more than one course (HAVING)

Advanced Queries

Students with average grade above overall average (Subquery)

Careers with students enrolled in semester ≥ 2 courses

Academic indicators using:

ROUND

SUM

MAX

MIN

COUNT

View Created

vista_historial_academico

This view displays:

Student name

Course name

Teacher name

Semester

Final grade

Purpose:

Simplifies complex JOIN queries

Allows controlled read-only access

Access Control (DCL)

Role created: revisor_academico

Granted SELECT permission on the academic history view

Modification permissions on inscripciones were revoked

This ensures read-only academic review access.

Transactions (TCL)

The project includes:

START TRANSACTION

SAVEPOINT

ROLLBACK

COMMIT

Purpose:

Ensure data consistency

Prevent incorrect grade updates

Demonstrate transaction control

Export

The database was exported using:

mysqldump -u root -p gestion_academica_universidad > gestion_academica_universidad.sql
Acceptance Criteria Met

✔ Proper relational model with PK and FK
✔ Constraints applied (NOT NULL, UNIQUE, CHECK)
✔ Sample data inserted
✔ Analytical queries executed
✔ View implemented
✔ Roles and permissions configured
✔ Transactions demonstrated

Technologies Used

MySQL

SQL (DDL, DML, DQL, DCL, TCL)