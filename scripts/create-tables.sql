-- ============================================================
-- SQL para crear tablas en Supabase - Piramide K
-- ============================================================

-- ============================================================
-- 1. TABLA: usuarios
-- ============================================================
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  edad INT,
  genero VARCHAR(10), -- 'hombre' o 'mujer'
  peso_actual DECIMAL(10, 2),
  altura DECIMAL(10, 2), -- en metros
  objetivo VARCHAR(100), -- 'adelgazar', 'mantener', 'ganar_musculo'
  actividad VARCHAR(50), -- 'sedentario', 'ligero', 'moderado', 'intenso'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_usuarios_email ON usuarios(email);

-- ============================================================
-- 2. TABLA: registros_imc
-- ============================================================
CREATE TABLE IF NOT EXISTS registros_imc (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  peso DECIMAL(10, 2) NOT NULL,
  altura DECIMAL(10, 2) NOT NULL, -- en metros
  imc DECIMAL(10, 2) NOT NULL,
  categoria VARCHAR(50) NOT NULL, -- 'Bajo peso', 'Normal', 'Sobrepeso', 'Obeso'
  plan_recomendado VARCHAR(100), -- 'plan_1400', 'plan_1800', 'plan_2000'
  calorias_recomendadas INT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_registros_imc_usuario ON registros_imc(usuario_id);
CREATE INDEX idx_registros_imc_fecha ON registros_imc(created_at DESC);

-- ============================================================
-- 3. TABLA: alimentos (mejorada)
-- ============================================================
CREATE TABLE IF NOT EXISTS alimentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL UNIQUE,
  racion VARCHAR(255),
  categoria VARCHAR(100) NOT NULL, -- Cereales, Verduras, Proteína, etc.
  descripcion TEXT,
  calorias DECIMAL(10, 2) DEFAULT 0,
  proteinas DECIMAL(10, 2) DEFAULT 0,
  carbohidratos DECIMAL(10, 2) DEFAULT 0,
  grasas DECIMAL(10, 2) DEFAULT 0,
  fibra DECIMAL(10, 2) DEFAULT 0,
  planes_permitidos TEXT[], -- ['plan_1400', 'plan_1800', 'plan_2000']
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_alimentos_nombre ON alimentos(nombre);
CREATE INDEX idx_alimentos_categoria ON alimentos(categoria);

-- ============================================================
-- 4. TABLA: planes_nutricionales
-- ============================================================
CREATE TABLE IF NOT EXISTS planes_nutricionales (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  nombre VARCHAR(255) NOT NULL,
  calorias_diarias INT NOT NULL,
  proteinas_diarias INT NOT NULL,
  carbohidratos_diarios INT NOT NULL,
  grasas_diarias INT NOT NULL,
  objetivo VARCHAR(100),
  dias_semana INT DEFAULT 7,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_planes_usuario ON planes_nutricionales(usuario_id);

-- ============================================================
-- 5. TABLA: comidas_plan
-- ============================================================
CREATE TABLE IF NOT EXISTS comidas_plan (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID NOT NULL REFERENCES planes_nutricionales(id) ON DELETE CASCADE,
  alimento_id UUID NOT NULL REFERENCES alimentos(id) ON DELETE CASCADE,
  cantidad DECIMAL(10, 2) NOT NULL,
  tipo VARCHAR(50) NOT NULL, -- 'desayuno', 'almuerzo', 'cena', 'snack'
  dia_semana INT, -- 1-7, NULL = todos los días
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_comidas_plan ON comidas_plan(plan_id);
CREATE INDEX idx_comidas_alimento ON comidas_plan(alimento_id);

-- ============================================================
-- 6. TABLA: historial_peso
-- ============================================================
CREATE TABLE IF NOT EXISTS historial_peso (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  peso DECIMAL(10, 2) NOT NULL,
  fecha DATE NOT NULL DEFAULT CURRENT_DATE,
  notas TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_historial_peso_usuario ON historial_peso(usuario_id);
CREATE INDEX idx_historial_peso_fecha ON historial_peso(fecha DESC);

-- ============================================================
-- DATOS INICIALES
-- ============================================================

-- Actualizar alimentos con planes permitidos (ejemplo)
-- Esta actualización se hará desde el script de importación
-- UPDATE alimentos 
-- SET planes_permitidos = CASE
--   WHEN categoria = 'Verduras' THEN ARRAY['plan_1400', 'plan_1800', 'plan_2000']
--   WHEN categoria = 'Frutas' THEN ARRAY['plan_1400', 'plan_1800', 'plan_2000']
--   WHEN categoria = 'Proteína' THEN ARRAY['plan_1400', 'plan_1800', 'plan_2000']
--   ELSE ARRAY['plan_1800', 'plan_2000']
-- END;

-- ============================================================
-- ROW LEVEL SECURITY (RLS) - Opcional pero recomendado
-- ============================================================

-- Habilitar RLS
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE registros_imc ENABLE ROW LEVEL SECURITY;
ALTER TABLE planes_nutricionales ENABLE ROW LEVEL SECURITY;
ALTER TABLE comidas_plan ENABLE ROW LEVEL SECURITY;
ALTER TABLE historial_peso ENABLE ROW LEVEL SECURITY;

-- Permitir lectura pública de alimentos
ALTER TABLE alimentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow read alimentos" ON alimentos
  FOR SELECT USING (true);

-- Políticas para usuarios autenticados
CREATE POLICY "Allow read own user" ON usuarios
  FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "Allow update own user" ON usuarios
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Políticas para registros de IMC
CREATE POLICY "Allow read own imc records" ON registros_imc
  FOR SELECT USING (auth.uid()::text = usuario_id::text);

CREATE POLICY "Allow insert own imc" ON registros_imc
  FOR INSERT WITH CHECK (auth.uid()::text = usuario_id::text);

-- Políticas para planes
CREATE POLICY "Allow read own plans" ON planes_nutricionales
  FOR SELECT USING (auth.uid()::text = usuario_id::text);

CREATE POLICY "Allow insert own plans" ON planes_nutricionales
  FOR INSERT WITH CHECK (auth.uid()::text = usuario_id::text);

CREATE POLICY "Allow update own plans" ON planes_nutricionales
  FOR UPDATE USING (auth.uid()::text = usuario_id::text);

-- Políticas para comidas
CREATE POLICY "Allow read own comidas" ON comidas_plan
  FOR SELECT USING (
    plan_id IN (
      SELECT id FROM planes_nutricionales 
      WHERE usuario_id::text = auth.uid()::text
    )
  );

CREATE POLICY "Allow insert own comidas" ON comidas_plan
  FOR INSERT WITH CHECK (
    plan_id IN (
      SELECT id FROM planes_nutricionales 
      WHERE usuario_id::text = auth.uid()::text
    )
  );

-- Políticas para historial de peso
CREATE POLICY "Allow read own weight history" ON historial_peso
  FOR SELECT USING (auth.uid()::text = usuario_id::text);

CREATE POLICY "Allow insert own weight" ON historial_peso
  FOR INSERT WITH CHECK (auth.uid()::text = usuario_id::text);

-- ============================================================
-- FIN - Todas las tablas creadas
-- ============================================================
