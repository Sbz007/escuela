import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Nota } from "@/pages/Notas";

interface NotaDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nota: Nota | null;
  onSave: (nota: Nota) => void;
}

export function NotaDialog({ open, onOpenChange, nota, onSave }: NotaDialogProps) {
  const { register, handleSubmit, reset, watch } = useForm<Nota>();

  const nota1 = watch("nota1");
  const nota2 = watch("nota2");
  const nota3 = watch("nota3");

  const calcularPromedio = () => {
    if (nota1 != null && nota2 != null && nota3 != null) {
      return ((Number(nota1) + Number(nota2) + Number(nota3)) / 3).toFixed(2);
    }
    return "0.00";
  };

  useEffect(() => {
    if (nota) {
      reset(nota);
    } else {
      reset({
        id: "",
        alumno_id: "",
        alumno_nombre: "",
        curso_id: "",
        curso_nombre: "",
        nota1: 0,
        nota2: 0,
        nota3: 0,
        promedio: 0,
      });
    }
  }, [nota, reset]);

  const onSubmit = (data: Nota) => {
    onSave(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{nota ? "Editar Nota" : "Nueva Nota"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="alumno_nombre">Alumno</Label>
            <Input id="alumno_nombre" {...register("alumno_nombre")} placeholder="Nombre completo del alumno" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="curso_nombre">Curso</Label>
            <Input id="curso_nombre" {...register("curso_nombre")} placeholder="Nombre del curso" required />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nota1">Nota 1</Label>
              <Input id="nota1" type="number" step="0.01" min="0" max="20" {...register("nota1", { valueAsNumber: true })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nota2">Nota 2</Label>
              <Input id="nota2" type="number" step="0.01" min="0" max="20" {...register("nota2", { valueAsNumber: true })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nota3">Nota 3</Label>
              <Input id="nota3" type="number" step="0.01" min="0" max="20" {...register("nota3", { valueAsNumber: true })} required />
            </div>
          </div>
          <div className="p-4 bg-muted rounded-md">
            <div className="flex justify-between items-center">
              <span className="font-medium">Promedio:</span>
              <span className="text-2xl font-bold text-primary">{calcularPromedio()}</span>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
