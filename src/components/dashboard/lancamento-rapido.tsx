
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { PlusCircle, Loader2 } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const LancamentoSchema = z.object({
  tipo: z.enum(["entradas", "saidas"]),
  nome: z.string().min(2, { message: "Nome deve ter pelo menos 2 caracteres." }),
  valor: z.coerce.number().positive({ message: "Valor deve ser positivo." }),
  data: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Data inválida." }),
});

type LancamentoFormValues = z.infer<typeof LancamentoSchema>;

export default function LancamentoRapido() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<LancamentoFormValues>({
    resolver: zodResolver(LancamentoSchema),
    defaultValues: {
      tipo: "entradas",
      nome: "",
      valor: 0,
      data: new Date().toISOString().split("T")[0],
    },
  });

  const onSubmit: SubmitHandler<LancamentoFormValues> = async (data) => {
    if (!firestore) {
      toast({ variant: "destructive", title: "Erro de Conexão", description: "Não foi possível conectar ao banco de dados." });
      return;
    }
    setIsSubmitting(true);
    try {
      const collectionName = data.tipo;
      await addDoc(collection(firestore, collectionName), {
        nome: data.nome,
        valor: data.valor,
        data: data.data,
        createdAt: serverTimestamp(),
      });
      toast({ title: "Sucesso!", description: `Lançamento adicionado em ${collectionName}.` });
      form.reset();
    } catch (error: any) {
      toast({ variant: "destructive", title: "Erro!", description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-sidebar-accent border-sidebar-border">
      <CardHeader className="p-4">
        <CardTitle className="flex items-center gap-2 text-sm">
          <PlusCircle className="h-4 w-4 text-primary"/>
          <span>Lançamento Rápido</span>
        </CardTitle>
        <CardDescription className="text-xs">
          Adicione entradas ou saídas.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="p-4 pt-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <FormField
              control={form.control}
              name="tipo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Tipo</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-8">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="entradas">Entrada</SelectItem>
                      <SelectItem value="saidas">Saída</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Salário" {...field} className="h-8" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="valor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Valor (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="1000.00" {...field} className="h-8" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="data"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Data</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} className="h-8" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full h-9" disabled={isSubmitting}>
              {isSubmitting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adicionando...</>
              ) : (
                "Adicionar Lançamento"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
