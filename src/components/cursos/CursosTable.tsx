import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { Curso } from "@/pages/Cursos";

interface CursosTableProps {
  cursos: Curso[];
  onEdit: (curso: Curso) => void;
  onDelete: (id: string) => void;
}

export function CursosTable({ cursos, onEdit, onDelete }: CursosTableProps) {
  if (cursos.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No hay cursos registrados. Haz clic en "Nuevo Curso" para agregar uno.
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre del Curso</TableHead>
            <TableHead>Profesor</TableHead>
            <TableHead>Año Escolar</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cursos.map((curso, index) => (
            <TableRow key={`${curso.id}_${index}`}>
              <TableCell className="font-medium">{curso.nombre_curso}</TableCell>
              <TableCell>{curso.profesor}</TableCell>
              <TableCell>{curso.anio_escolar}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(curso)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(curso.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
