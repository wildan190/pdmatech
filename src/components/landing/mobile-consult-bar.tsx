'use client';

import Link from 'next/link';
import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

type MobileConsultBarProps = {
  lang: string;
  label: string;
};

export default function MobileConsultBar({ lang, label }: MobileConsultBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85 px-4 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <Button asChild className="w-full min-h-11 font-semibold shadow-sm">
        <Link href={`/${lang}/contact`} className="flex items-center justify-center gap-2">
          <MessageSquare className="h-4 w-4" />
          <span>{label}</span>
        </Link>
      </Button>
    </div>
  );
}
