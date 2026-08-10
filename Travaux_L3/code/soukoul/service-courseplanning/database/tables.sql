-- DDL SCRIPT FOR COURSEPLANNING DATABASE (MySQL)

-- ----------------------------------------------------
-- 1. TABLES DE RÉFÉRENCE (Entités Simples)
-- ----------------------------------------------------
CREATE TABLE IF NOT EXISTS schools (
    id INT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS classes (
    id INT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS classrooms (
    id INT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS teachers (
    id INT PRIMARY KEY
);

CREATE TABLE courses (
    id INT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS task (
    id INT PRIMARY KEY
    -- Autres colonnes de statut (ex: status_code, start_time, end_time) peuvent être ajoutées ici
);

-- ----------------------------------------------------
-- 2. TABLES DE GESTION DU CACHE ET MÉTA-DONNÉES
-- ----------------------------------------------------

-- Cache des plannings (stocke le JSON du planning validé)
CREATE TABLE IF NOT EXISTS cached_planning (
    school_id INT NOT NULL,
    year INT NOT NULL,
    creation_date DATETIME NOT NULL,
    planning_data JSON, -- Utiliser JSON pour le stockage structuré si supporté, sinon TEXT
    PRIMARY KEY (school_id, year),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
);

-- Table de traçage des modifications (pour la validation du cache)
CREATE TABLE IF NOT EXISTS school_metadata (
    school_id INT NOT NULL,
    year INT NOT NULL,
    last_modification_date DATETIME NOT NULL,
    PRIMARY KEY (school_id, year),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
);


-- ----------------------------------------------------
-- 3. TABLES DE RELATION (avec Clés Étrangères)
-- ----------------------------------------------------

CREATE TABLE IF NOT EXISTS compositions (
    school_id INT NOT NULL,
    year INT NOT NULL,
    classroom_id INT NOT NULL,
    PRIMARY KEY (school_id, year, classroom_id),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS promotions (
    school_id INT NOT NULL,
    year INT NOT NULL,
    class_id INT NOT NULL,
    PRIMARY KEY (school_id, year, class_id),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS employees (
    school_id INT NOT NULL,
    year INT NOT NULL,
    teacher_id INT NOT NULL,
    PRIMARY KEY (school_id, year, teacher_id),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS teacher_ability (
    teacher_id INT NOT NULL,
    class_id INT NOT NULL,
    PRIMARY KEY (teacher_id, class_id),
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS subjects_taught_by_teacher (
    teacher_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (teacher_id, course_id),
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS subjects_taught_in_class (
    school_id INT NOT NULL,
    year INT NOT NULL,
    class_id INT NOT NULL,
    course_id INT NOT NULL,
    weekly_time INT NOT NULL, -- Temps hebdomadaire en unités (heures/périodes)
    PRIMARY KEY (school_id, year, class_id, course_id),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS teachers_availability (
    school_id INT NOT NULL,
    year INT NOT NULL,
    teacher_id INT NOT NULL,
    day INT NOT NULL, -- Ex: 1=Lundi
    arrival_time TIME NOT NULL,
    departure_time TIME NOT NULL,
    PRIMARY KEY (school_id, year, teacher_id, day, arrival_time),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE
);

-- j'ai ajouté un champ "year" dans chacune de ces tables
CREATE TABLE IF NOT EXISTS breaks (
    school_id INT NOT NULL,
    year INT NOT NULL,
    day INT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    PRIMARY KEY (school_id, year, day, start_time),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS days_of_courses (
    school_id INT NOT NULL,
    year INT NOT NULL,
    class_id INT NOT NULL,
    day INT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    PRIMARY KEY (school_id, year, class_id, day),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS courses_duration (
    school_id INT NOT NULL,
    year INT NOT NULL,
    class_id INT NOT NULL,
    course_id INT NOT NULL,
    min_duration INT NOT NULL,
    max_duration INT NOT NULL,
    PRIMARY KEY (school_id, year, class_id, course_id),
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

