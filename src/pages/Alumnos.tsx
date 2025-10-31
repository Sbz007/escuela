// pages/Alumnos.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { AlumnoDialog } from "@/components/alumnos/AlumnoDialog";
import { AlumnosTable } from "@/components/alumnos/AlumnosTable";

export interface Alumno {
  id: string;
  nombre: string;
  apellidos: string;
  dni: string;
  grado: string;
  seccion: string;
  aprobado?: number;
  desaprobado?: number;
  correo?: string; // sigue opcional, no se muestra
}

const API_URL = "https://backed-49i1.onrender.com";

const Alumnos = () => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAlumno, setEditingAlumno] = useState<Alumno | null>(null);

  // ==============================
  // Traer datos desde Supabase
  // ==============================
  const fetchAlumnos = async () => {
    try {
      const res = await fetch(`${API_URL}/get_table/alumnos_6toA_matematica_luis`);
      const json = await res.json();

      if (json.data && Array.isArray(json.data)) {
        const parsed = json.data.map((row: any, index: number) => ({
          id: row.id?.toString() || index.toString(),
          nombre: row.nombre || "",
          apellidos: row.apellidos || "",
          dni: row.dni || "",
          grado: row.grado || "",
          seccion: row.seccion || "",
          aprobado: row.aprobado || 0,
          desaprobado: row.desaprobado || 0,
          correo: row.correo || "", // opcional
        }));
        setAlumnos(parsed);
      } else {
        setAlumnos([]);
      }
    } catch (err) {
      console.error("Error trayendo alumnos:", err);
    }
  };

  useEffect(() => {
    fetchAlumnos();
  }, []);

  // ==============================
  // Guardar cambios en frontend
  // ==============================
  const handleSave = (alumno: Alumno) => {
    if (editingAlumno) {
      setAlumnos(alumnos.map((a) => (a.id === alumno.id ? alumno : a)));
    } else {
      setAlumnos([...alumnos, { ...alumno, id: Date.now().toString() }]);
    }
    setDialogOpen(false);
    setEditingAlumno(null);
  };

  const handleEdit = (alumno: Alumno) => {
    setEditingAlumno(alumno);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setAlumnos(alumnos.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Alumnos</h2>
          <p className="text-muted-foreground">
            Gestiona el registro de estudiantes
          </p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Alumno
        </Button>
      </div>

      <Button onClick={fetchAlumnos} variant="secondary">
        🔄 Actualizar desde Supabase
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Alumnos</CardTitle>
        </CardHeader>
        <CardContent>
          <AlumnosTable
            alumnos={alumnos}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      <AlumnoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        alumno={editingAlumno}
        onSave={handleSave}
      />
    </div>
  );
};

export default Alumnos;
