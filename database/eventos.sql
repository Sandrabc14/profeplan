CREATE TABLE eventos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL, -- Para saber de qué profe es este evento
    titulo VARCHAR(150) NOT NULL, -- Ej: "Claustro de profesores", "Excursión al museo"
    descripcion TEXT, -- Detalles extra (opcional)
    fecha_inicio DATETIME NOT NULL, -- Día y hora a la que empieza
    fecha_fin DATETIME NOT NULL, -- Día y hora a la que acaba
    color_fondo VARCHAR(20) DEFAULT '#3788d8', -- Color para pintarlo en el calendario de React
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE CASCADE
);