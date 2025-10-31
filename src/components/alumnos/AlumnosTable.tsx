import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { Alumno } from "@/pages/Alumnos";

interface AlumnosTableProps {
  alumnos: Alumno[];
  onEdit: (alumno: Alumno) => void;
  onDelete: (id: string) => void;
}

export function AlumnosTable({ alumnos, onEdit, onDelete }: AlumnosTableProps) {
  if (alumnos.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No hay alumnos registrados. Haz clic en "Nuevo Alumno" o “Actualizar desde Supabase”.
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombres</TableHead>
            <TableHead>Apellidos</TableHead>
            <TableHead>Grado</TableHead>
            <TableHead>Sección</TableHead>
            <TableHead>DNI</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alumnos.map((alumno, index) => (
            <TableRow key={`${alumno.id}_${index}`}>
              <TableCell>{alumno.nombre}</TableCell>
              <TableCell>{alumno.apellidos}</TableCell>
              <TableCell>{alumno.grado}</TableCell>
              <TableCell>{alumno.seccion}</TableCell>
              <TableCell>{alumno.dni}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(alumno)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(alumno.id)}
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
