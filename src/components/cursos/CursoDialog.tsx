import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Curso } from "@/pages/Cursos";

interface CursoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  curso: Curso | null;
  onSave: (curso: Curso) => void;
}

export function CursoDialog({ open, onOpenChange, curso, onSave }: CursoDialogProps) {
  const { register, handleSubmit, reset } = useForm<Curso>();

  useEffect(() => {
    if (curso) {
      reset(curso);
    } else {
      reset({
        id: "",
        nombre_curso: "",
        profesor: "",
        anio_escolar: "",
      });
    }
  }, [curso, reset]);

  const onSubmit = (data: Curso) => {
    onSave({ ...data, id: curso?.id || "" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{curso ? "Editar Curso" : "Nuevo Curso"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre_curso">Nombre del Curso</Label>
            <Input id="nombre_curso" {...register("nombre_curso")} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profesor">Profesor</Label>
            <Input id="profesor" {...register("profesor")} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="anio_escolar">Año Escolar</Label>
            <Input
              id="anio_escolar"
              {...register("anio_escolar")}
              placeholder="2024"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
