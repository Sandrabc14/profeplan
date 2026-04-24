CREATE TABLE tutorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_alumno INT NOT NULL,
    fecha_hora DATETIME NOT NULL,
    motivo VARCHAR(255) NOT NULL,
    estado ENUM('Pendiente', 'Realizada', 'Cancelada') DEFAULT 'Pendiente',
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id) ON DELETE CASCADE
);