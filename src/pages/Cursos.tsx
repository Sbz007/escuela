// pages/Cursos.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { CursoDialog } from "@/components/cursos/CursoDialog";
import { CursosTable } from "@/components/cursos/CursosTable";

export interface Curso {
  id: string;
  nombre_curso: string;
  profesor: string;
  anio_escolar: string;
}

const API_URL = "https://backed-49i1.onrender.com";

const Cursos = () => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCurso, setEditingCurso] = useState<Curso | null>(null);

  // ======================
  // GET cursos desde backend
  // ======================
  const fetchCursos = async () => {
    try {
      const res = await fetch(`${API_URL}/get_table/cursos_6toA_matematica_luis`);
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      const json = await res.json();

      console.log("📦 Datos recibidos:", json);

      // Adaptar los nombres de las claves al formato esperado
      const data = (json.data || []).map((item: any) => ({
        id: item.id,
        nombre_curso: item.nombre ?? item.nombre_curso ?? "Sin nombre",
        profesor: item.curso ?? item.profesor ?? "Sin profesor",
        anio_escolar: item.anio ?? item.anio_escolar ?? "2025",
      }));

      setCursos(data);
    } catch (err) {
      console.error("❌ Error obteniendo cursos:", err);
      setCursos([]);
    }
  };

  useEffect(() => {
    fetchCursos();
  }, []);

  // ======================
  // Guardado temporal en frontend
  // ======================
  const handleSave = (curso: Curso) => {
    if (editingCurso) {
      setCursos(cursos.map((c) => (c.id === curso.id ? curso : c)));
    } else {
      setCursos([...cursos, { ...curso, id: Date.now().toString() }]);
    }
    setDialogOpen(false);
    setEditingCurso(null);
  };

  const handleEdit = (curso: Curso) => {
    setEditingCurso(curso);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setCursos(cursos.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Cursos</h2>
          <p className="text-muted-foreground">Gestiona los cursos académicos</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Curso
        </Button>
      </div>

      <Button onClick={fetchCursos} variant="secondary">
        🔄 Actualizar desde Supabase
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Cursos</CardTitle>
        </CardHeader>
        <CardContent>
          <CursosTable
            cursos={cursos}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      <CursoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        curso={editingCurso}
        onSave={handleSave}
      />
    </div>
  );
};

export default Cursos;
