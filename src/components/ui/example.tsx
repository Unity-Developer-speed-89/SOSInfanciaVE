/**
 * Componente de ejemplo que muestra cómo usar los componentes de Shadcn/ui
 * Puedes eliminar este archivo cuando ya no lo necesites
 */

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function ExampleUsage() {
  return (
    <div className="container mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Ejemplo de Componentes Shadcn/ui</h1>
      
      {/* Ejemplo de Botones */}
      <Card>
        <CardHeader>
          <CardTitle>Botones</CardTitle>
          <CardDescription>Diferentes variantes de botones</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </CardContent>
      </Card>

      {/* Ejemplo de Inputs */}
      <Card>
        <CardHeader>
          <CardTitle>Inputs</CardTitle>
          <CardDescription>Campo de entrada de texto</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="text" placeholder="Escribe algo..." />
          <Input type="email" placeholder="email@ejemplo.com" />
          <Input type="password" placeholder="Contraseña" />
        </CardContent>
      </Card>
    </div>
  )
}
