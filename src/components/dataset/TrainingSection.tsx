import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Brain, Play, StopCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TrainingStatus = "idle" | "training" | "completed" | "error";

const API_URL = "http://127.0.0.1:8000"; // tu backend

export function TrainingSection() {
  const [modelType, setModelType] = useState("classification");
  const [epochs, setEpochs] = useState("10");
  const [batchSize, setBatchSize] = useState("32");
  const [status, setStatus] = useState<TrainingStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const handleStartTraining = async () => {
    if (status === "training") {
      toast({ title: "Entrenamiento en curso", description: "Ya hay un entrenamiento en progreso", variant: "destructive" });
      return;
    }

    setStatus("training");
    setProgress(0);
    setResults(null);

    try {
      const res = await fetch(`${API_URL}/train_model`, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({
     model_type: modelType,
     epochs: parseInt(epochs, 10),
     batch_size: parseInt(batchSize, 10),
     }),
   });
 

      const data = await res.json();

      if (res.ok) {
        // Simula progreso hasta 100%
        const interval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval);
              setStatus("completed");
              setResults(data);
              toast({
                title: "Entrenamiento completado",
                description: `Precisión final: ${(data.test_accuracy * 100).toFixed(2)}%`,
              });
              return 100;
            }
            return prev + 5;
          });
        }, 200);
      } else {
        setStatus("error");
        toast({ title: "Error entrenamiento", description: data.error || "Error desconocido", variant: "destructive" });
      }
    } catch (err) {
      setStatus("error");
      toast({ title: "Error de conexión", description: String(err), variant: "destructive" });
    }
  };

  const handleStopTraining = () => {
    setStatus("idle");
    setProgress(0);
    toast({ title: "Entrenamiento detenido", description: "El proceso ha sido cancelado" });
  };

  const handleReset = () => {
    setStatus("idle");
    setProgress(0);
    setResults(null);
  };

  const getStatusIcon = () => {
    switch (status) {
      case "training": return <Brain className="h-5 w-5 animate-pulse text-primary" />;
      case "completed": return <CheckCircle2 className="h-5 w-5 text-chart-2" />;
      case "error": return <AlertTriangle className="h-5 w-5 text-destructive" />;
      default: return <Brain className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "training": return "Entrenando modelo...";
      case "completed": return "Entrenamiento completado";
      case "error": return "Error en el entrenamiento";
      default: return "Listo para entrenar";
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Entrenamiento de Modelos</CardTitle>
            <CardDescription>Configura y entrena modelos de IA con tus datos</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="text-sm font-medium">{getStatusText()}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="model-type">Tipo de Modelo</Label>
            <Select value={modelType} onValueChange={setModelType} disabled={status === "training"}>
              <SelectTrigger id="model-type"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="classification">Clasificación</SelectItem>
                <SelectItem value="regression">Regresión</SelectItem>
                <SelectItem value="clustering">Clustering</SelectItem>
                <SelectItem value="neural-network">Red Neuronal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="epochs">Épocas</Label>
            <Input id="epochs" type="number" value={epochs} onChange={(e) => setEpochs(e.target.value)} min="1" max="1000" disabled={status === "training"} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="batch-size">Tamaño de Lote</Label>
            <Input id="batch-size" type="number" value={batchSize} onChange={(e) => setBatchSize(e.target.value)} min="1" max="256" disabled={status === "training"} />
          </div>
        </div>

        {status === "training" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progreso</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {status === "completed" && results && (
          <div className="rounded-lg bg-accent p-4 space-y-2">
            <h4 className="font-semibold text-sm">Resultados del Entrenamiento</h4>
            <div className="grid gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Precisión:</span>
                <span className="font-medium">{(results.test_accuracy * 100).toFixed(2)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pérdida:</span>
                <span className="font-medium">{results.test_loss.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Épocas entrenadas:</span>
                <span className="font-medium">{results.epochs}</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          {status === "idle" || status === "completed" ? (
            <>
              <Button onClick={handleStartTraining} className="flex-1">
                <Play className="mr-2 h-4 w-4" />
                Iniciar Entrenamiento
              </Button>
              {status === "completed" && <Button onClick={handleReset} variant="outline">Resetear</Button>}
            </>
          ) : (
            <Button onClick={handleStopTraining} variant="destructive" className="flex-1">
              <StopCircle className="mr-2 h-4 w-4" />
              Detener Entrenamiento
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
