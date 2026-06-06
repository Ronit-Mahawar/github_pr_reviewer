"use client";
import {trpc} from "@/lib/trpc";
import  { Skeleton } from "./ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";

export function HealthCheck() {
    const {data,isLoading,error} =trpc.health.useQuery();
    const result =trpc.health.useQuery();
   
    if(isLoading){
        return <Skeleton className="h-6 w-24" />
    }

    if(error){
        return <Badge variant="destructive">API Error</Badge>
    }
    return <Badge variant="secondary">
        API : {data?.status} {data?.timestamps}
    </Badge>

}
