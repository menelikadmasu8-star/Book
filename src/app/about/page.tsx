"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-animated animate-gradient-x bg-[length:200%_200%] flex flex-col items-center py-12">
      <div className="w-full max-w-3xl grid md:grid-cols-2 gap-8 bg-white/70 rounded-xl shadow-lg p-8">
        <Card>
          <CardHeader>
            <CardTitle>የሰ/ት/ቤቱ ተልዕኮ</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>በአምነትና ትምህርት ማበረታቻ</li>
              <li>የቤተክርስቲያን ፍትህ ማስተላለፊያ</li>
              <li>ባህልና ሃይማኖት ማዳበሪያ</li>
              <li>ማህበረሰብ ለማገልገል</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>የሰንበት ት/ት ቤቱ ዓላማ</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>ተማሪዎች በተስፋፋ አማካይነት ለማዳበር</li>
              <li>የኦርቶዶክስ የሃይማኖት ምስክርነት ማድረግ</li>
              <li>የቤተ መፅሀፍት ማስተዳደርና ማበረታቻ</li>
            </ul>
          </CardContent>
        </Card>
      </div>
      <Link href="/" className="mt-8">
        <Button variant="outline">Back</Button>
      </Link>
    </main>
  );
}