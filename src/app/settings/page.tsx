
"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  LayoutDashboard,
  Settings,
  PlusCircle,
  Trash2,
  DollarSign,
  Download,
  RotateCcw,
  Edit,
  Save,
  XCircle,
  Wallet,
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
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { usePortfolioStore } from "@/hooks/use-portfolio-store";
import type { Asset } from "@/lib/data";
import ClientOnly from "@/components/client-only";
import { useToast } from "@/hooks/use-toast";

function SalaryCard() {
  const { monthlySalary, updateMonthlySalary } = usePortfolioStore();
  const [salary, setSalary] = useState(monthlySalary);
  const { toast } = useToast();

  const handleSave = () => {
    updateMonthlySalary(salary);
    toast({
      title: "Renda Salva!",
      description: "Sua renda mensal foi atualizada com sucesso.",
    });
  };
  
  // Sync local state with store value
  React.useEffect(() => {
    setSalary(monthlySalary);
  }, [monthlySalary]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Renda Mensal</CardTitle>
        <CardDescription>
          Defina seu salário ou renda mensal principal.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="salary">Salário (R$)</Label>
          <Input 
            id="salary" 
            name="salary" 
            type="number" 
            step="100" 
            placeholder="25000.00" 
            value={salary}
            onChange={(e) => setSalary(parseFloat(e.target.value) || 0)}
          />
        </div>
        <Button onClick={handleSave} className="w-full">
          <Wallet className="mr-2"/>
          Salvar Renda
        </Button>
      </CardContent>
    </Card>
  );
}


export default function SettingsPage() {
  const { assets, addAsset, updateAsset, deleteAsset, reset } = usePortfolioStore();
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);
  const [editedAsset, setEditedAsset] = useState<Asset | null>(null);

  const handleAddAsset = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAsset: Asset = {
      id: Date.now().toString(),
      name: formData.get("name") as string,
      category: formData.get("category") as Asset['category'],
      value: parseFloat(formData.get("value") as string),
      acquisitionDate: formData.get("date") as string,
      status: "ativo",
      notes: formData.get("notes") as string,
    };
    addAsset(newAsset);
    e.currentTarget.reset();
  };

  const handleDeleteAsset = (assetId: string) => {
    deleteAsset(assetId);
  };
  
  const handleEditClick = (asset: Asset) => {
    setEditingAssetId(asset.id);
    setEditedAsset({ ...asset });
  };

  const handleCancelEdit = () => {
    setEditingAssetId(null);
    setEditedAsset(null);
  };

  const handleSaveEdit = (assetId: string) => {
    if (!editedAsset) return;
    updateAsset(editedAsset);
    setEditingAssetId(null);
    setEditedAsset(null);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: keyof Asset) => {
    if (!editedAsset) return;
  
    let value: string | number = e.target.value;
    if (field === 'value') {
      value = parseFloat(value);
    }
  
    setEditedAsset({ ...editedAsset, [field]: value });
  };
  
  const handleSelectChange = (value: string, field: keyof Asset) => {
    if (!editedAsset) return;
    setEditedAsset({ ...editedAsset, [field]: value });
  };

  const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);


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
        <SidebarFooter className="p-2">
            {/* AI Insights Removed */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <ClientOnly>
          <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <Card className="bg-card/80">
              <CardHeader>
                <CardTitle>⚙️ Configurações do Patrimônio</CardTitle>
                <CardDescription>
                  Controle patrimonial ativo: adicione, venda e gerencie seus ativos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1 space-y-6">
                    <SalaryCard />
                    <Card>
                      <CardHeader>
                        <CardTitle>Adicionar Novo Ativo</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-4" onSubmit={handleAddAsset}>
                          <div>
                            <Label htmlFor="name">Nome do Ativo</Label>
                            <Input id="name" name="name" placeholder="Ex: Ações Apple" required />
                          </div>
                          <div>
                            <Label htmlFor="category">Categoria</Label>
                            <Select name="category" required>
                              <SelectTrigger id="category">
                                <SelectValue placeholder="Selecione a categoria" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Ações">Ações</SelectItem>
                                <SelectItem value="Cripto">Cripto</SelectItem>
                                <SelectItem value="Imóveis">Imóveis</SelectItem>
                                <SelectItem value="Produtos">Produtos</SelectItem>
                                <SelectItem value="Infoprodutos">Infoprodutos</SelectItem>
                                <SelectItem value="Caixa">Caixa</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="value">Valor (R$)</Label>
                            <Input id="value" name="value" type="number" step="0.01" placeholder="15000.00" required />
                          </div>
                          <div>
                            <Label htmlFor="date">Data de Aquisição</Label>
                            <Input id="date" name="date" type="date" required />
                          </div>
                          <div>
                            <Label htmlFor="notes">Observações</Label>
                            <Input id="notes" name="notes" placeholder="Corretora, localização, etc." />
                          </div>
                          <Button type="submit" className="w-full">
                            <PlusCircle className="mr-2"/>
                            Adicionar Ativo
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-primary">Tabela de Ativos</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm"><Download className="mr-2" /> Exportar CSV</Button>
                        <Button variant="destructive" size="sm" onClick={reset}><RotateCcw className="mr-2" /> Resetar Simulação</Button>
                      </div>
                    </div>
                    <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[200px]">Ativo</TableHead>
                            <TableHead>Categoria</TableHead>
                            <TableHead className="text-right">Valor</TableHead>
                            <TableHead className="text-center w-[150px]">Ações</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {assets.map((asset) => (
                            <TableRow key={asset.id}>
                              {editingAssetId === asset.id && editedAsset ? (
                                <>
                                  <TableCell>
                                    <Input value={editedAsset.name} onChange={(e) => handleInputChange(e, 'name')} />
                                  </TableCell>
                                  <TableCell>
                                    <Select value={editedAsset.category} onValueChange={(value) => handleSelectChange(value, 'category')}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="Ações">Ações</SelectItem>
                                        <SelectItem value="Cripto">Cripto</SelectItem>
                                        <SelectItem value="Imóveis">Imóveis</SelectItem>
                                        <SelectItem value="Produtos">Produtos</SelectItem>
                                        <SelectItem value="Infoprodutos">Infoprodutos</SelectItem>
                                        <SelectItem value="Caixa">Caixa</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    <Input type="number" value={editedAsset.value} onChange={(e) => handleInputChange(e, 'value')} className="text-right" />
                                  </TableCell>
                                  <TableCell className="text-center space-x-1">
                                    <Button variant="ghost" size="icon" title="Salvar" onClick={() => handleSaveEdit(asset.id)}>
                                      <Save className="h-4 w-4 text-green-500" />
                                    </Button>
                                    <Button variant="ghost" size="icon" title="Cancelar" onClick={handleCancelEdit}>
                                      <XCircle className="h-4 w-4 text-red-500" />
                                    </Button>
                                  </TableCell>
                                </>
                              ) : (
                                <>
                                  <TableCell className="font-medium">{asset.name}</TableCell>
                                  <TableCell>{asset.category}</TableCell>
                                  <TableCell className="text-right font-mono">{formatCurrency(asset.value)}</TableCell>
                                  <TableCell className="text-center space-x-1">
                                    <Button variant="ghost" size="icon" title="Editar" onClick={() => handleEditClick(asset)}>
                                      <Edit className="h-4 w-4 text-blue-500" />
                                    </Button>
                                    <Button variant="ghost" size="icon" title="Vender">
                                      <DollarSign className="h-4 w-4 text-green-500" />
                                    </Button>
                                    <Button variant="ghost" size="icon" title="Excluir" onClick={() => handleDeleteAsset(asset.id)}>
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
              </CardContent>
            </Card>
          </main>
        </ClientOnly>
      </SidebarInset>
    </SidebarProvider>
  );
}
