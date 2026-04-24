-- Tabla para los exámenes, trabajos o tareas evaluables
CREATE TABLE evaluaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL, -- Apunta al profesor/usuario que la crea
    titulo VARCHAR(100) NOT NULL, 
    fecha DATE,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla PIVOTE que une al Alumno con la Evaluación y guarda su nota
CREATE TABLE notas (
    id_alumno INT NOT NULL,
    id_evaluacion INT NOT NULL,
    calificacion DECIMAL(4,2) DEFAULT 0.00, 
    PRIMARY KEY (id_alumno, id_evaluacion),
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id) ON DELETE CASCADE,
    FOREIGN KEY (id_evaluacion) REFERENCES evaluaciones(id) ON DELETE CASCADE
);