-- Procédure stockée (ou simple instruction) pour mettre à jour les métadonnées
-- Utiliser REPLACE INTO pour insérer ou mettre à jour la ligne
DELIMITER //

CREATE PROCEDURE update_school_metadata_cache(IN s_id INT, IN s_year INT)
BEGIN
    REPLACE INTO school_metadata (school_id, year, last_modification_date)
    VALUES (s_id, s_year, NOW());
END //

DELIMITER ;


-- TRIGGERS SUR LES TABLES CRITIQUES (Insertion, Mise à jour, Suppression)

-- 1. Disponibilités des enseignants
CREATE TRIGGER tr_availability_insert AFTER INSERT ON teachers_availability
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_availability_update AFTER UPDATE ON teachers_availability
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_availability_delete AFTER DELETE ON teachers_availability
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 2. Cours dispensés dans une classe (programme et temps hebdomadaire)
CREATE TRIGGER tr_subjects_class_insert AFTER INSERT ON subjects_taught_in_class
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_subjects_class_update AFTER UPDATE ON subjects_taught_in_class
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_subjects_class_delete AFTER DELETE ON subjects_taught_in_class
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 3. Affectation des enseignants à l'école
CREATE TRIGGER tr_employees_insert AFTER INSERT ON employees
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_employees_delete AFTER DELETE ON employees
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 4. Affectation des salles de classe
CREATE TRIGGER tr_compositions_insert AFTER INSERT ON compositions
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_compositions_delete AFTER DELETE ON compositions
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 5. Breaks (Pauses)
CREATE TRIGGER tr_breaks_insert AFTER INSERT ON breaks
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_breaks_update AFTER UPDATE ON breaks
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_breaks_delete AFTER DELETE ON breaks
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 6. Days_of_Courses (Plages horaires quotidiennes)
CREATE TRIGGER tr_days_of_courses_insert AFTER INSERT ON days_of_courses
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_days_of_courses_update AFTER UPDATE ON days_of_courses
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_days_of_courses_delete AFTER DELETE ON days_of_courses
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);

-- 7. Courses_Duration (Durée min/max des cours)
CREATE TRIGGER tr_courses_duration_insert AFTER INSERT ON courses_duration
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_courses_duration_update AFTER UPDATE ON courses_duration
FOR EACH ROW CALL update_school_metadata_cache(NEW.school_id, NEW.year);

CREATE TRIGGER tr_courses_duration_delete AFTER DELETE ON courses_duration
FOR EACH ROW CALL update_school_metadata_cache(OLD.school_id, OLD.year);
