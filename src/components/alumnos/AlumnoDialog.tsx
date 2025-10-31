import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alumno } from "@/pages/Alumnos";

interface AlumnoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alumno: Alumno | null;
  onSave: (alumno: Alumno) => void;
}

export function AlumnoDialog({ open, onOpenChange, alumno, onSave }: AlumnoDialogProps) {
  const { register, handleSubmit, reset } = useForm<Alumno>();

  useEffect(() => {
    if (alumno) {
      reset(alumno);
    } else {
      reset({
        id: "",
        nombre: "",
        apellidos: "",
        grado: "",
        seccion: "",
        dni: "",
      });
    }
  }, [alumno, reset]);

  const onSubmit = (data: Alumno) => {
    onSave({ ...data, id: alumno?.id || Date.now().toString() });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{alumno ? "Editar Alumno" : "Nuevo Alumno"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombres</Label>
              <Input id="nombre" {...register("nombre")} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellidos">Apellidos</Label>
              <Input id="apellidos" {...register("apellidos")} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="grado">Grado</Label>
              <Input id="grado" {...register("grado")} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seccion">Sección</Label>
              <Input id="seccion" {...register("seccion")} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dni">DNI</Label>
            <Input id="dni" {...register("dni")} required maxLength={8} />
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
