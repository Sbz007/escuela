import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { TrainingSection } from "@/components/dataset/TrainingSection";

const API_URL = "https://backed-49i1.onrender.com";


const Dataset = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string[][]>([]);
  const [tablesInserted, setTablesInserted] = useState<any[]>([]);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.endsWith(".csv")) {
      toast({ title: "Error", description: "Selecciona un archivo CSV", variant: "destructive" });
      return;
    }

    setFile(selectedFile);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text
        .split("\n")
        .filter(Boolean)
        .slice(0, 6)
        .map((row) => row.split(","));
      setPreview(rows);
    };
    reader.readAsText(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return toast({ title: "Error", description: "Selecciona un archivo primero", variant: "destructive" });

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_URL}/upload_csv`, { method: "POST", body: formData });
      const data = await res.json();

      if (res.ok && data.tables) {
        // Guardamos info de tablas creadas
        setTablesInserted((prev) => [...prev, ...data.tables]);

        const tablesInfo = data.tables.map((t: any) => `${t.table_name} (${t.rows} filas)`).join(", ");
        toast({ title: "Archivo subido correctamente", description: tablesInfo });

        // Actualizamos vista previa con los datos limpios
        const csvRes = await fetch(`${API_URL}/get_cleaned_csv`);
        const cleanedData = await csvRes.json();
        if (Array.isArray(cleanedData) && cleanedData.length > 0) {
          const rows = cleanedData.slice(0, 5).map((row: any) => Object.values(row));
          setPreview(rows);
        }
      } else {
        toast({ title: "Error al subir archivo", description: data.error || "No se pudo procesar el CSV", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error de conexión", description: String(error), variant: "destructive" });
    }
  };

  const handleCleanData = async (action: string = "clean_all") => {
    if (!tablesInserted.length) return toast({ title: "Error", description: "Primero sube un CSV", variant: "destructive" });

    try {
      const res = await fetch(`${API_URL}/clean_data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();

      if (res.ok) {
        toast({ title: "Limpieza completada", description: data.message });

        // Actualizar preview con datos limpios
        const csvRes = await fetch(`${API_URL}/get_cleaned_csv`);
        const cleanedData = await csvRes.json();
        if (Array.isArray(cleanedData) && cleanedData.length > 0) {
          const rows = cleanedData.slice(0, 5).map((row: any) => Object.values(row));
          setPreview(rows);
        }
      } else {
        toast({ title: "Error limpieza", description: data.error || "No se pudo limpiar", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error de conexión", description: String(error), variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Subir Dataset</h2>
        <p className="text-muted-foreground">Carga y limpia tus datos para poblar el sistema</p>
      </div>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          El archivo CSV debe contener las columnas correctas según tipo de datos
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Cargar Archivo CSV</CardTitle>
          <CardDescription>Selecciona un archivo CSV para importar datos al sistema</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <label htmlFor="csv-upload" className="cursor-pointer">
              <div className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                <Upload className="h-4 w-4" />
                <span>Seleccionar archivo</span>
              </div>
              <input id="csv-upload" type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
            </label>

            {file && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>{file.name}</span>
              </div>
            )}
          </div>

          {preview.length > 0 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold mb-2">Vista Previa (primeras 5 filas)</h3>
                <div className="border rounded-md overflow-x-auto">
                  <table className="w-full text-sm">
                    <tbody>
                      {preview.map((row, i) => (
                        <tr key={i} className={i === 0 ? "bg-muted font-medium" : ""}>
                          {row.map((cell, j) => (
                            <td key={j} className="px-4 py-2 border-r last:border-r-0">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <Button onClick={() => handleCleanData("clean_all")} variant="outline">
                    Limpiar datos nulos/vacíos
                  </Button>
                  <Button onClick={handleUpload}>
                    Cargar al sistema
                  </Button>
                </div>

                {tablesInserted.length > 0 && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    <strong>Tablas creadas:</strong>{" "}
                    {tablesInserted.map((t) => `${t.table_name} (${t.rows} filas)`).join(", ")}
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <TrainingSection />
    </div>
  );
};

export default Dataset;
