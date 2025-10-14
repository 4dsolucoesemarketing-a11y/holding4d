
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

type AssetRow = {
  name: string;
  iconName: string;
  value: number;
  percentage: number;
  variation: number;
};

type AssetTableProps = {
  assets: AssetRow[];
};

const Icon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
    const LucideIcon = LucideIcons[name as keyof typeof LucideIcons] as LucideIcons.LucideIcon;
    if (!LucideIcon) return null;
    return <LucideIcon {...props} />;
};


export default function AssetTable({ assets }: AssetTableProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <Card className="transition-all hover:scale-[1.01] hover:shadow-lg">
      <CardHeader>
        <CardTitle>Painel de Ativos</CardTitle>
        <CardDescription>Visão detalhada por categoria de ativo.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Categoria</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead className="text-right">% do Total</TableHead>
              <TableHead className="text-right">Variação (mês)</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assets.map((asset) => {
              const isPositive = asset.variation >= 0;
              return (
                <TableRow key={asset.name} className="cursor-pointer hover:bg-muted/50 transition-all duration-200">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Icon name={asset.iconName} className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{asset.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">{formatCurrency(asset.value)}</TableCell>
                  <TableCell className="text-right font-mono">{asset.percentage.toFixed(1)}%</TableCell>
                  <TableCell className="text-right">
                  <Badge
                      variant="outline"
                      className={cn(
                        'font-mono',
                        isPositive ? 'text-[hsl(var(--neon-green))] border-[hsl(var(--neon-green))]' : 'text-[hsl(var(--neon-red))] border-[hsl(var(--neon-red))]'
                      )}
                       style={{ boxShadow: `0 0 5px ${isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'}` }}
                    >
                      {isPositive ? '+' : ''}
                      {asset.variation.toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                        <ArrowRight className="h-4 w-4" />
                        <span className="sr-only">Ver detalhes</span>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
