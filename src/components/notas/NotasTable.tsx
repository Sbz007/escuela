import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { Nota } from "@/pages/Notas";

interface NotasTableProps {
  notas: Nota[];
  onEdit: (nota: Nota) => void;
  onDelete: (id: string) => void;
}

export function NotasTable({ notas, onEdit, onDelete }: NotasTableProps) {
  if (notas.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No hay notas registradas. Haz clic en "Nueva Nota" para agregar una.
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Alumno</TableHead>
            <TableHead>Curso</TableHead>
            <TableHead className="text-center">Nota 1</TableHead>
            <TableHead className="text-center">Nota 2</TableHead>
            <TableHead className="text-center">Nota 3</TableHead>
            <TableHead className="text-center">Promedio</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notas.map((nota) => (
            <TableRow key={nota.id}>
              <TableCell className="font-medium">{nota.alumno_nombre}</TableCell>
              <TableCell>{nota.curso_nombre}</TableCell>
              <TableCell className="text-center">{nota.nota1.toFixed(2)}</TableCell>
              <TableCell className="text-center">{nota.nota2.toFixed(2)}</TableCell>
              <TableCell className="text-center">{nota.nota3.toFixed(2)}</TableCell>
              <TableCell className="text-center">
                <span className="font-bold text-primary">
                  {nota.promedio.toFixed(2)}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(nota)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(nota.id)}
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
