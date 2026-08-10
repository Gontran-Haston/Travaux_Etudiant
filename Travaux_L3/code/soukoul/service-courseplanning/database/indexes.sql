-- INDEXES POUR UNE RÉCUPÉRATION EFFICACE DES DONNÉES CONTEXTUELLES

-- Pour l'accès rapide aux disponibilités par enseignant, année et jour
CREATE INDEX idx_teachers_availability_teacher_day
ON teachers_availability (school_id, year, teacher_id, day);

-- Pour l'accès rapide aux cours par classe, année et école
CREATE INDEX idx_subjects_taught_in_class_school_year_class
ON subjects_taught_in_class (school_id, year, class_id);

-- Pour l'accès rapide à tous les enseignants/salles d'une école/année
CREATE INDEX idx_employees_school_year
ON employees (school_id, year);

CREATE INDEX idx_compositions_school_year
ON compositions (school_id, year);

-- Pour les vérifications d'habilitation (quels cours l'enseignant peut donner)
CREATE INDEX idx_subjects_taught_by_teacher_teacher
ON subjects_taught_by_teacher (teacher_id);

-- Index pour la recherche rapide de toutes les pauses d'une école/année
CREATE INDEX idx_breaks_school_year
ON breaks (school_id, year);

-- Index pour la recherche rapide de toutes les plages horaires d'une école/année
CREATE INDEX idx_days_of_courses_school_year
ON days_of_courses (school_id, year);

-- Index pour la recherche rapide des plages horaires d'une classe spécifique pour une année
CREATE INDEX idx_days_of_courses_class
ON days_of_courses (school_id, year, class_id);

-- Index pour la recherche rapide de toutes les contraintes de durée d'une école/année
CREATE INDEX idx_courses_duration_school_year
ON courses_duration (school_id, year);

-- Index pour la recherche rapide des contraintes de durée d'une classe spécifique
CREATE INDEX idx_courses_duration_class
ON courses_duration (school_id, year, class_id);
