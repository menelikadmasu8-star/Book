"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Info, LogIn } from "lucide-react";

const infoCards = [
  {
    title: "ዶግማ",
    description: "የኦርቶዶክስ ተዋህዶ ቤተክርስቲያን የፍትህ ሥርዓት።"
  },
  {
    title: "ምሥጢራተ ቤተ ክርስቲያን",
    description: "ሰባቱ ምሥጢራት የቤተክርስቲያኑ መሠረታዊ አካላት ናቸው።"
  },
  {
    title: "አምስቱ አዕማደ ምሥጢራት",
    description: "የእምነቱ መሠረቶች።"
  },
  {
    title: "የወር በዓላት",
    description: "በየወሩ የሚከበሩ በዓላት ዝርዝር።"
  },
  {
    title: "ምሥጢረ ሥላሴ",
    description: "መንፈሳዊ አንደበት ሥላሴ።"
  },
  {
    title: "፯ቱ የአዋጅ አጽዋማት",
    description: "የቤተ ክርስቲያኑ የጾም ዘመናት።"
  },
  {
    title: "፯ቱ የጸሎት ጊዜያት",
    description: "በየቀኑ ሰባቱ ጸሎት ጊዜያት።"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-animated animate-gradient-x bg-[length:200%_200%] p-0">
      <header className="w-full flex items-center justify-between px-8 py-6 bg-white/40 backdrop-blur rounded-b-2xl shadow">
        <h1 className="text-3xl font-bold text-gray-900">Digital Library Management System</h1>
        <nav className="flex items-center gap-4">
          <Link href="/about">
            <Button variant="outline" className="flex gap-2 items-center">
              <Info size={18} /> About Us
            </Button>
          </Link>
          <Link href="/login">
            <Button className="flex gap-2 items-center">
              <LogIn size={18} /> Login
            </Button>
          </Link>
        </nav>
        {/* Language Switcher placeholder */}
        <div className="ml-4">
          <Button variant="ghost" size="sm">አማ</Button>
          <Button variant="ghost" size="sm">EN</Button>
        </div>
      </header>
      <section className="w-full max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-semibold mb-4 text-center text-white drop-shadow-lg">
          በቅዱስ ጊዮርጊስ የአስተዳደር የስነ ጥበብ ት/ቤት የዲጂታል ቤተ መፅሀፍት አስተዳደር ስርዓት
        </h2>
        <p className="text-lg text-center text-white/90 mb-8">
          ይህ መተግበሪያ የኢትዮጵያ ባህልና ሃይማኖታዊ መጻሕፍትን ለማስተዳደር፣ ለማስቀመጥና ለአመታዊ ዕቅዶች በቀላሉ ለመደምደም የተዘጋጀ ነው።
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infoCards.map((card) => (
            <Card key={card.title} className="bg-white/90 shadow hover:scale-105 transition-transform">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-primary">{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{card.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}