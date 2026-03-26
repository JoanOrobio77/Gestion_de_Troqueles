import React, { useCallback, useEffect, useState } from "react";
import api from "../../services/api";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { ModalCrearEditarMaterial } from "../modals/modal-crear-editar-material";
import { ModalConsumoMateriales } from "../modals/modal-consumo-materiales";
import { Pencil, Trash2 } from "lucide-react";

type TipoMaterial = { id_tipo: number; nombre: string };
type Unidad = { id_unidad: number; nombre: string };

type MaterialRow = {
  id_material: number;
  codigo_sap: string | null;
  id_unidad: number | null;
  descripcion: string | null;
  id_tipo: number | null;
  tipo_nombre: string | null;
  unidad_nombre: string | null;
};

const defaultForm = {
  codSap: "",
  unidad: "",
  descripcion: "",
};

export function Materiales() {
  const [rows, setRows] = useState<MaterialRow[]>([]);
  const [tipos, setTipos] = useState<TipoMaterial[]>([]);
  const [unidades, setUnidades] = useState<Unidad[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tabValue, setTabValue] = useState<string>("");
  const [modalMaterialOpen, setModalMaterialOpen] = useState(false);
  const [modalConsumoOpen, setModalConsumoOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<MaterialRow | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [matRes, tiposRes, unidadesRes] = await Promise.all([
        api.get<MaterialRow[]>("/materiales"),
        api.get<TipoMaterial[]>("/materiales/tipos"),
        api.get<Unidad[]>("/materiales/unidades"),
      ]);
      setRows(matRes.data ?? []);
      setTipos(tiposRes.data ?? []);
      setUnidades(unidadesRes.data ?? []);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Error cargando materiales";
      setError(msg);
      console.error("fetchData materiales failed:", err);
    } finally {
      setLoading(false);
    }
  }, [tabValue]);

  useEffect(() => {
    void fetchData();
  }, []);

  // Cuando llegan tipos y no hay tab seleccionado, elegir el primero
  useEffect(() => {
    if (tipos.length > 0 && !tabValue) setTabValue(String(tipos[0].id_tipo));
  }, [tipos, tabValue]);

  const filteredRows = tabValue
    ? rows.filter((r) => String(r.id_tipo) === tabValue)
    : rows;

  const openAddMaterial = () => {
    setEditingMaterial(null);
    setModalMaterialOpen(true);
  };

  const openEditMaterial = (row: MaterialRow) => {
    setEditingMaterial(row);
    setModalMaterialOpen(true);
  };

  const handleSaveMaterial = async (form: {
    codSap: string;
    unidad: string;
    descripcion: string;
  }) => {
    setError(null);
    const idUnidad =
      unidades.find((u) => u.nombre === form.unidad)?.id_unidad ?? null;
    const idTipo = tabValue ? parseInt(tabValue, 10) : null;
    const payload = {
      codigo_sap: form.codSap.trim() || null,
      id_unidad: idUnidad,
      descripcion: form.descripcion.trim() || null,
      id_tipo: idTipo,
    };
    try {
      if (editingMaterial) {
        await api.put(`/materiales/${editingMaterial.id_material}`, payload);
      } else {
        await api.post("/materiales", payload);
      }
      await fetchData();
      setModalMaterialOpen(false);
      setEditingMaterial(null);
    } catch (err) {
      console.error("save material failed:", err);
      setError(
        err instanceof Error ? err.message : "No se pudo guardar el material"
      );
    }
  };

  const handleDelete = async (row: MaterialRow) => {
    const confirmed = window.confirm(
      `¿Eliminar el material "${row.codigo_sap ?? row.id_material}"? Esta acción no se puede deshacer.`
    );
    if (!confirmed) return;
    try {
      await api.delete(`/materiales/${row.id_material}`);
      await fetchData();
      if (editingMaterial?.id_material === row.id_material) {
        setModalMaterialOpen(false);
        setEditingMaterial(null);
      }
    } catch (err) {
      console.error("onDelete material failed:", err);
      setError(
        err instanceof Error ? err.message : "No se pudo eliminar"
      );
    }
  };

  const categoriaNombre =
    tipos.find((t) => String(t.id_tipo) === tabValue)?.nombre ?? "Materiales";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#003366]">Materiales</h1>
          <p className="text-sm text-muted-foreground">
            Catálogo de materiales por categoría
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9]/10"
            onClick={() => setModalConsumoOpen(true)}
          >
            + Registrar consumo
          </Button>
          <Button
            type="button"
            className="bg-[#0EA5E9] hover:bg-[#0EA5E9]/90"
            onClick={openAddMaterial}
          >
            + Añadir material
          </Button>
        </div>
      </div>

      {error ? (
        <Alert className="border-red-200 bg-red-50 text-red-900">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <Card>
        <CardContent className="pt-6">
          <Tabs
            value={tabValue}
            onValueChange={setTabValue}
            className="w-full"
          >
            <TabsList className="h-auto flex-wrap gap-1 bg-transparent p-0 border-b border-gray-200 rounded-none w-full justify-start">
              {tipos.map((t) => (
                <TabsTrigger
                  key={t.id_tipo}
                  value={String(t.id_tipo)}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#0EA5E9] data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  {t.nombre}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value={tabValue} className="mt-4">
              {loading ? (
                <p className="text-sm text-muted-foreground py-8">
                  Cargando…
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>COD.SAP</TableHead>
                      <TableHead>UNIDAD</TableHead>
                      <TableHead>DESCRIPCIÓN</TableHead>
                      <TableHead className="w-[120px]">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRows.map((row) => (
                      <TableRow key={row.id_material}>
                        <TableCell className="font-medium">
                          {row.codigo_sap ?? "-"}
                        </TableCell>
                        <TableCell>{row.unidad_nombre ?? "-"}</TableCell>
                        <TableCell>{row.descripcion ?? "-"}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="text-[#0EA5E9] hover:text-[#0EA5E9] hover:bg-[#0EA5E9]/10"
                              onClick={() => openEditMaterial(row)}
                              aria-label="Editar"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleDelete(row)}
                              aria-label="Eliminar"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredRows.length === 0 && !loading ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          className="text-center text-sm text-muted-foreground py-8"
                        >
                          Sin materiales en esta categoría.
                        </TableCell>
                      </TableRow>
                    ) : null}
                  </TableBody>
                </Table>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {modalMaterialOpen && (
        <ModalCrearEditarMaterial
          categoria={categoriaNombre}
          material={
            editingMaterial
              ? {
                  id: String(editingMaterial.id_material),
                  codSap: editingMaterial.codigo_sap ?? "",
                  unidad: editingMaterial.unidad_nombre ?? "",
                  descripcion: editingMaterial.descripcion ?? "",
                }
              : undefined
          }
          unidades={unidades.map((u) => u.nombre)}
          onClose={() => {
            setModalMaterialOpen(false);
            setEditingMaterial(null);
          }}
          onSave={handleSaveMaterial}
        />
      )}

      {modalConsumoOpen && (
        <ModalConsumoMateriales onClose={() => setModalConsumoOpen(false)} />
      )}
    </div>
  );
}
