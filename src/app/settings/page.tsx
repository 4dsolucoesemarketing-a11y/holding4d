
"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  LayoutDashboard,
  Settings,
  PlusCircle,
  Trash2,
  Edit,
  Save,
  XCircle,
  ArrowDown,
  ArrowUp,
  Landmark,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ClientOnly from "@/components/client-only";
import { useToast } from "@/hooks/use-toast";
import { useCollection } from "@/firebase/use-collection";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


type GenericAsset = {
  id: string;
  nome: string;
  valor: number;
  data: string;
  [key: string]: any;
};

function CrudTable<T extends GenericAsset>({
  collectionName,
  data,
  columns,
  formFields,
  title,
}: {
  collectionName: string;
  data: T[];
  columns: { key: keyof T; label: string; format?: (value: any) => string }[];
  formFields: { name: keyof T; label: string; type: string; placeholder: string; options?: string[] }[];
  title: string;
}) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedItem, setEditedItem] = useState<Partial<T> | null>(null);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const handleAddItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newItem: any = { createdAt: serverTimestamp() };
    formFields.forEach(field => {
      let value: any = formData.get(field.name as string);
      if (field.type === 'number') {
        value = parseFloat(value.replace(',', '.')) || 0;
      }
      newItem[field.name] = value;
    });

    try {
      await addDoc(collection(firestore, collectionName), newItem);
      toast({ title: "Sucesso!", description: `${title} adicionado.` });
      form.reset();
    } catch (error: any) {
      toast({ variant: 'destructive', title: "Erro!", description: error.message });
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, collectionName, id));
      toast({ title: "Sucesso!", description: `${title} removido.` });
    } catch (error: any) {
      toast({ variant: 'destructive', title: "Erro!", description: error.message });
    }
  };

  const handleEditClick = (item: T) => {
    setEditingId(item.id);
    setEditedItem({ ...item });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedItem(null);
  };

  const handleSaveEdit = async () => {
    if (!firestore || !editedItem || !editingId) return;
    try {
      const docRef = doc(firestore, collectionName, editingId);
      const { id, ...dataToUpdate } = editedItem;
      // Ensure numeric values are stored as numbers
      const numericFields = formFields.filter(f => f.type === 'number').map(f => f.name);
      for(const key in dataToUpdate) {
        if(numericFields.includes(key as keyof T) && typeof dataToUpdate[key] === 'string') {
          dataToUpdate[key] = parseFloat((dataToUpdate[key] as string).replace(',', '.')) || 0;
        }
      }
      await updateDoc(docRef, dataToUpdate);
      toast({ title: "Sucesso!", description: `${title} atualizado.` });
      setEditingId(null);
      setEditedItem(null);
    } catch (error: any) {
      toast({ variant: 'destructive', title: "Erro!", description: error.message });
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: keyof T) => {
    if (!editedItem) return;
    const { value } = e.target;
    setEditedItem({ ...editedItem, [field]: formFields.find(f => f.name === field)?.type === 'number' ? parseFloat(value.replace(',', '.')) : value });
  };
  
  const handleSelectChange = (value: string, field: keyof T) => {
    if (!editedItem) return;
    setEditedItem({ ...editedItem, [field]: value });
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Adicionar Novo {title}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleAddItem}>
              {formFields.map(field => (
                <div key={field.name as string}>
                  <Label htmlFor={field.name as string}>{field.label}</Label>
                  {field.type === 'select' ? (
                     <Select name={field.name as string} required>
                       <SelectTrigger id={field.name as string}>
                         <SelectValue placeholder={field.placeholder} />
                       </SelectTrigger>
                       <SelectContent>
                         {field.options?.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
                       </SelectContent>
                     </Select>
                  ) : (
                    <Input id={field.name as string} name={field.name as string} type={field.type} placeholder={field.placeholder} required step={field.type === 'number' ? '0.01' : undefined} />
                  )}
                </div>
              ))}
              <Button type="submit" className="w-full">
                <PlusCircle className="mr-2"/>
                Adicionar {title}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map(col => <TableHead key={col.key as string} className={col.key === 'valor' ? 'text-right' : ''}>{col.label}</TableHead>)}
                <TableHead className="text-center w-[150px]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item) => (
                <TableRow key={item.id}>
                  {editingId === item.id && editedItem ? (
                    <>
                      {columns.map(col => (
                        <TableCell key={col.key as string}>
                          {formFields.find(f => f.name === col.key)?.type === 'select' ? (
                            <Select value={editedItem[col.key] as string} onValueChange={(value) => handleSelectChange(value, col.key)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                {formFields.find(f => f.name === col.key)?.options?.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input
                              type={formFields.find(f => f.name === col.key)?.type || 'text'}
                              value={editedItem[col.key] as any}
                              onChange={(e) => handleInputChange(e, col.key)}
                              className={col.key === 'valor' ? 'text-right' : ''}
                            />
                          )}
                        </TableCell>
                      ))}
                      <TableCell className="text-center space-x-1">
                        <Button variant="ghost" size="icon" title="Salvar" onClick={handleSaveEdit}>
                          <Save className="h-4 w-4 text-green-500" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Cancelar" onClick={handleCancelEdit}>
                          <XCircle className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      {columns.map(col => (
                        <TableCell key={col.key as string} className={`${col.key === 'valor' ? 'text-right font-mono' : ''} font-medium`}>
                          {col.key === 'valor' ? formatCurrency(item[col.key] as number) : String(item[col.key])}
                        </TableCell>
                      ))}
                      <TableCell className="text-center space-x-1">
                        <Button variant="ghost" size="icon" title="Editar" onClick={() => handleEditClick(item)}>
                          <Edit className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Excluir" onClick={() => handleDeleteItem(item.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}


export default function SettingsPage() {
  const firestore = useFirestore();
  const { data: entradas } = useCollection(firestore ? collection(firestore, "entradas") : null);
  const { data: saidas } = useCollection(firestore ? collection(firestore, "saidas") : null);
  const { data: ativos } = useCollection(firestore ? collection(firestore, "ativos") : null);

  const commonFields = [
    { name: 'nome', label: 'Nome', type: 'text', placeholder: 'Ex: Salário' },
    { name: 'valor', label: 'Valor (R$)', type: 'number', placeholder: '1000.00' },
    { name: 'data', label: 'Data', type: 'date', placeholder: '' }
  ];

  const ativoFields = [
    { name: 'nome', label: 'Nome do Ativo', type: 'text', placeholder: 'Ex: Ações Apple' },
    { name: 'categoria', label: 'Categoria', type: 'select', placeholder: 'Selecione a categoria', options: ['Ações', 'Cripto', 'Imóveis', 'Produtos', 'Infoprodutos', 'Caixa'] },
    { name: 'valor', label: 'Valor (R$)', type: 'number', placeholder: '15000.00' },
    { name: 'data', label: 'Data de Aquisição', type: 'date', placeholder: '' }
  ];

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="items-center justify-center text-lg font-semibold tracking-tighter text-primary group-data-[collapsible=icon]:hidden">
          HOLDING 4D
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Dashboard">
                  <Link href="/">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive tooltip="Configurações">
                <Link href="/settings">
                  <Settings />
                  <span>Configurações</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <ClientOnly>
          <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <Card className="bg-card/80">
              <CardHeader>
                <CardTitle>⚙️ Centro de Controle Patrimonial</CardTitle>
                <CardDescription>
                  Gerencie suas entradas, saídas e ativos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="entradas" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="entradas"><ArrowUp className="mr-2"/>Entradas</TabsTrigger>
                    <TabsTrigger value="saidas"><ArrowDown className="mr-2"/>Saídas</TabsTrigger>
                    <TabsTrigger value="ativos"><Landmark className="mr-2"/>Ativos</TabsTrigger>
                  </TabsList>
                  <TabsContent value="entradas" className="mt-6">
                    <CrudTable
                      collectionName="entradas"
                      data={entradas || []}
                      columns={[{key: 'nome', label: 'Nome'}, {key: 'valor', label: 'Valor'}, {key: 'data', label: 'Data'}]}
                      formFields={commonFields}
                      title="Entrada"
                    />
                  </TabsContent>
                   <TabsContent value="saidas" className="mt-6">
                     <CrudTable
                       collectionName="saidas"
                       data={saidas || []}
                       columns={[{key: 'nome', label: 'Nome'}, {key: 'valor', label: 'Valor'}, {key: 'data', label: 'Data'}]}
                       formFields={commonFields}
                       title="Saída"
                     />
                   </TabsContent>
                   <TabsContent value="ativos" className="mt-6">
                     <CrudTable
                       collectionName="ativos"
                       data={ativos || []}
                       columns={[{key: 'nome', label: 'Nome'}, {key: 'categoria', label: 'Categoria'}, {key: 'valor', label: 'Valor'}, {key: 'data', label: 'Data'}]}
                       formFields={ativoFields}
                       title="Ativo"
                     />
                   </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </main>
        </ClientOnly>
      </SidebarInset>
    </SidebarProvider>
  );
}

    