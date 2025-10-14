
"use client";

import { Bell, LogOut, Settings, User as UserIcon, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { user } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '@/lib/utils';
import { SidebarTrigger } from '../ui/sidebar';
import { Skeleton } from '../ui/skeleton';

type DashboardHeaderProps = {
  totalValue?: number;
  monthlyChange?: number;
  loading?: boolean;
};

export default function DashboardHeader({ totalValue = 0, monthlyChange = 0, loading = false }: DashboardHeaderProps) {
  const formattedValue = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalValue);
  const isPositive = monthlyChange >= 0;

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="md:hidden"/>
      <div className="flex items-center gap-2 font-mono text-sm tracking-tighter">
        <span className="font-semibold text-primary">HOLDING 4D</span>
        {loading ? (
           <div className="flex items-center gap-2">
             <Skeleton className="h-4 w-24" />
             <Skeleton className="h-4 w-12" />
           </div>
        ) : (
          <>
            <span className="text-foreground/80">{formattedValue}</span>
            <span
              className={cn(
                'font-semibold',
                isPositive ? 'text-[hsl(var(--neon-green))]' : 'text-[hsl(var(--neon-red))]'
              )}
              style={{ textShadow: `0 0 8px ${isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'}` }}
            >
              {isPositive ? '▲' : '▼'} {monthlyChange.toFixed(2)}%
            </span>
          </>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
         {loading && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Calculando...</span>
          </div>
        )}
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="man portrait" />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <UserIcon />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                <span>Settings</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
