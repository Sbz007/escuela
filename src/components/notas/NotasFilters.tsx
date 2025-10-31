import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { useState } from "react";

interface NotasFiltersProps {
  onFilter: (alumnoId: string, cursoId: string) => void;
}

export function NotasFilters({ onFilter }: NotasFiltersProps) {
  const [alumnoId, setAlumnoId] = useState("");
  const [cursoId, setCursoId] = useState("");

  const handleFilter = () => {
    onFilter(alumnoId, cursoId);
  };

  const handleClear = () => {
    setAlumnoId("");
    setCursoId("");
    onFilter("", "");
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-end gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="filter-alumno">Buscar por Alumno</Label>
            <Input
              id="filter-alumno"
              placeholder="Nombre del alumno..."
              value={alumnoId}
              onChange={(e) => setAlumnoId(e.target.value)}
            />
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="filter-curso">Buscar por Curso</Label>
            <Input
              id="filter-curso"
              placeholder="Nombre del curso..."
              value={cursoId}
              onChange={(e) => setCursoId(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleFilter}>
              <Filter className="mr-2 h-4 w-4" />
              Filtrar
            </Button>
            <Button variant="outline" onClick={handleClear}>
              Limpiar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
