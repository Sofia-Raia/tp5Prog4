from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pymysql
import json

app = FastAPI()

# Configuración de CORS para que React (puerto 5173 por defecto) pueda hablar con FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuración de la conexión a MySQL
def get_db_connection():
    return pymysql.connect(
        host='localhost',
        user='root', 
        password='', # No tiene contraseña
        database='db_participantes',
        cursorclass=pymysql.cursors.DictCursor
    )

# Modelo Pydantic que refleja exactamente los campos de tu Formulario.tsx
class ParticipanteCreate(BaseModel):
    nombre: str
    email: str
    edad: int
    pais: str
    modalidad: str
    tecnologias: list[str]
    nivel: str
    aceptaTerminos: bool

# 1. Endpoint: Obtener todos los participantes (GET)
@app.get("/participantes")
def obtener_participantes():
    conexion = get_db_connection()
    try:
        with conexion.cursor() as cursor:
            cursor.execute("SELECT * FROM participantes")
            resultados = cursor.fetchall()
            
            # La base de datos guarda las tecnologías como un string de texto (JSON).
            # Acá lo volvemos a transformar en una lista de Python para que React lo entienda.
            for fila in resultados:
                if isinstance(fila['tecnologias'], str):
                    fila['tecnologias'] = json.loads(fila['tecnologias'])
            
            return resultados
    finally:
        conexion.close()

# 2. Endpoint: Crear un nuevo participante (POST)
@app.post("/participantes")
def crear_participante(participante: ParticipanteCreate):
    conexion = get_db_connection()
    try:
        with conexion.cursor() as cursor:
            # Preparamos la consulta SQL
            sql = """
                INSERT INTO participantes 
                (nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos) 
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """
            
            # Convertimos la lista de Python ['React', 'Node'] a un string JSON '["React", "Node"]'
            tecnologias_json = json.dumps(participante.tecnologias)
            
            # Agrupamos los valores en el mismo orden que la consulta SQL
            valores = (
                participante.nombre,
                participante.email,
                participante.edad,
                participante.pais,
                participante.modalidad,
                tecnologias_json,
                participante.nivel,
                participante.aceptaTerminos
            )
            
            # Ejecutamos y guardamos los cambios
            cursor.execute(sql, valores)
            conexion.commit()
            
            # Retornamos el objeto creado sumándole el ID que le generó MySQL
            return {"id": cursor.lastrowid, **participante.model_dump()}
    finally:
        conexion.close()

# 3. Endpoint: Eliminar un participante (DELETE)
@app.delete("/participantes/{id}")
def eliminar_participante(id: int):
    conexion = get_db_connection()
    try:
        with conexion.cursor() as cursor:
            cursor.execute("DELETE FROM participantes WHERE id = %s", (id,))
            conexion.commit()
            
            # Si rowcount es 0, significa que no encontró ese ID en la base de datos
            if cursor.rowcount == 0:
                raise HTTPException(status_code=404, detail="Participante no encontrado")
                
            return {"mensaje": "Participante eliminado exitosamente"}
    finally:
        conexion.close()

# 4. NUEVO Endpoint TP5: Actualizar un participante (PUT)
@app.put("/participantes/{id}")
def actualizar_participante(id: int, participante: ParticipanteCreate):
    conexion = get_db_connection()
    try:
        with conexion.cursor() as cursor:
            # Preparamos la consulta SQL de actualización
            sql = """
                UPDATE participantes 
                SET nombre = %s, email = %s, edad = %s, pais = %s, 
                    modalidad = %s, tecnologias = %s, nivel = %s, aceptaTerminos = %s
                WHERE id = %s
            """
            
            tecnologias_json = json.dumps(participante.tecnologias)
            
            # Agrupamos los valores (¡El id va al final por el WHERE!)
            valores = (
                participante.nombre,
                participante.email,
                participante.edad,
                participante.pais,
                participante.modalidad,
                tecnologias_json,
                participante.nivel,
                participante.aceptaTerminos,
                id
            )
            
            cursor.execute(sql, valores)
            conexion.commit()
            
            if cursor.rowcount == 0:
                # OJO: Si enviamos los mismos datos que ya tenía, rowcount también será 0.
                # Para estar seguros, primero verificamos si el ID existe realmente.
                cursor.execute("SELECT id FROM participantes WHERE id = %s", (id,))
                if not cursor.fetchone():
                    raise HTTPException(status_code=404, detail="Participante no encontrado")
            
            # Retornamos el objeto actualizado para que el frontend lo use
            return {"id": id, **participante.model_dump()}
    finally:
        conexion.close()