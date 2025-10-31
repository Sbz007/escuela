import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Download } from "lucide-react";
import { NotaDialog } from "@/components/notas/NotaDialog";
import { NotasTable } from "@/components/notas/NotasTable";
import { NotasFilters } from "@/components/notas/NotasFilters";
import { useToast } from "@/hooks/use-toast";
import { supabase } from '@/lib/supabase';


export interface Nota {
  id: string;
  alumno_id: string;
  alumno_nombre: string;
  curso_id: string;
  curso_nombre: string;
  nota1: number;
  nota2: number;
  nota3: number;
  promedio: number;
}

const Notas = () => {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [filteredNotas, setFilteredNotas] = useState<Nota[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNota, setEditingNota] = useState<Nota | null>(null);
  const { toast } = useToast();

  // ===========================
  // Traer notas desde Supabase
  // ===========================
  const fetchNotas = async () => {
    const { data, error } = await supabase.from("notas").select("*");
    if (error) {
      toast({ title: "Error", description: error.message });
    } else if (data) {
      setNotas(data as Nota[]);
      setFilteredNotas(data as Nota[]);
    }
  };

  useEffect(() => {
    fetchNotas();
  }, []);

  // ===========================
  // Guardar / actualizar nota
  // ===========================
  const handleSave = async (nota: Nota) => {
    const promedio = (nota.nota1 + nota.nota2 + nota.nota3) / 3;
    const notaConPromedio = { ...nota, promedio };

    if (editingNota) {
      const { error } = await supabase
        .from("notas")
        .update(notaConPromedio)
        .eq("id", nota.id);

      if (error) {
        toast({ title: "Error", description: error.message });
        return;
      }
      toast({ title: "Nota actualizada" });
    } else {
      const { data, error } = await supabase
        .from("notas")
        .insert([{ ...notaConPromedio, id: Date.now().toString() }]);
      if (error) {
        toast({ title: "Error", description: error.message });
        return;
      }
      toast({ title: "Nota agregada" });
    }

    setDialogOpen(false);
    setEditingNota(null);
    fetchNotas();
  };

  const handleEdit = (nota: Nota) => {
    setEditingNota(nota);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("notas").delete().eq("id", id);
    if (error) {
      toast({ title: "Error", description: error.message });
    } else {
      toast({ title: "Nota eliminada" });
      fetchNotas();
    }
  };

  const handleFilter = (alumnoId: string, cursoId: string) => {
    let filtered = notas;
    if (alumnoId) filtered = filtered.filter((n) => n.alumno_nombre.includes(alumnoId));
    if (cursoId) filtered = filtered.filter((n) => n.curso_nombre.includes(cursoId));
    setFilteredNotas(filtered);
  };

  const handleExport = () => {
    toast({
      title: "Funcionalidad en desarrollo",
      description: "La exportación estará disponible pronto.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Notas</h2>
          <p className="text-muted-foreground">Registro y gestión de calificaciones</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleExport} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Nota
          </Button>
        </div>
      </div>

      <NotasFilters onFilter={handleFilter} />

      <Card>
        <CardHeader>
          <CardTitle>Registro de Notas</CardTitle>
        </CardHeader>
        <CardContent>
          <NotasTable
            notas={filteredNotas}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      <NotaDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        nota={editingNota}
        onSave={handleSave}
      />
    </div>
  );
};

export default Notas;
