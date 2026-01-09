"use client";

import { User, Users } from "lucide-react";
import { useEffect, useState } from "react";

export default function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/visitors"); 
        const data = await res.json();

        if(!res.ok){
            throw new Error(data.error || 'Failed to fetch count');
        }

        setCount(data.count);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch visitor count: ", error);
        setLoading(false);
      }
    };

    const IncrementCount = async () => {
        try{
            const res = await fetch('/api/visitors',{
                method: 'POST',
            });
            const data = await res.json();

            if(data.incremented){
                setCount(data.count);
            }else{
                setCount(data.count);
            }
        }catch(error){
            console.error('Failed to increment visitor count:',error);
        }
    };

    fetchCount();
    IncrementCount();
  },[]);

  if(loading){
    return(
        <div className="flex items-center gap-2 text-foreground/60">
            <Users className="w-4 h-4 animate-pulse" />
            <span className="text-sm font-medium">...</span>
        </div>
    )
  }

  return(
    <div className="flex items-center gap-2 text-foreground/70">
        <User className="w-4 h-4" />
        <span className="text-sm font-medium">
            {count?.toLocaleString() || '0'} visitors
        </span>
    </div>
  )

}
