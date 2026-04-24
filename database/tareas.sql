CREATE TABLE tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL, -- Apunta al profesor/usuario
    texto VARCHAR(255) NOT NULL,
    es_importante BOOLEAN DEFAULT FALSE,
    esta_completada BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE CASCADE
);alumnos