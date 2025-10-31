import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, ClipboardList, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const statsData = [
  { title: "Total Alumnos", value: "0", icon: Users, color: "text-primary" },
  { title: "Cursos Activos", value: "0", icon: BookOpen, color: "text-chart-2" },
  { title: "Notas Registradas", value: "0", icon: ClipboardList, color: "text-chart-3" },
  { title: "Promedio General", value: "0.0", icon: TrendingUp, color: "text-chart-4" },
];

const chartData = [
  { curso: "Matemáticas", promedio: 0 },
  { curso: "Comunicación", promedio: 0 },
  { curso: "Ciencias", promedio: 0 },
  { curso: "Historia", promedio: 0 },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground">Resumen general del sistema</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Promedio por Curso</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="curso" />
              <YAxis domain={[0, 20]} />
              <Tooltip />
              <Bar dataKey="promedio" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top 3 Mejores Alumnos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              No hay datos disponibles. Sube un dataset o registra notas para ver el ranking.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
