"use client";

import React, { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  BookOpen,
  Calendar,
  GraduationCap,
  LogOut,
  Menu,
  MessageCircle,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/shared/utils";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  current?: boolean;
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const menuItems: SidebarItem[] = [
    {
      name: "Instructors",
      href: "/instructors",
      icon: GraduationCap,
      current: pathname.startsWith("/instructors"),
    },
    {
      name: "Courses",
      href: "/courses",
      icon: BookOpen,
      current: pathname.startsWith("/courses"),
    },
    {
      name: "Bookings",
      href: "/bookings",
      icon: Calendar,
      current: pathname.startsWith("/bookings"),
    },
    {
      name: "Contact Us",
      href: "/contact",
      icon: MessageCircle,
      current: pathname.startsWith("/contact"),
    },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={toggleMobileMenu}
          className="p-2"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Mobile backdrop */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black opacity-50"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "flex h-full w-64 flex-col fixed inset-y-0 z-50 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out",
          "lg:translate-x-0",
          isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-center py-4">
          <div className="flex flex-col items-center space-y-3">
            <Link
              href="/welcome"
              className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-white hover:scale-110 transition-transform duration-200"
            >
              <Image
                src="/logo-white-bg.jpg"
                alt="Cambridge Driving Academy Logo"
                width={48}
                height={48}
                className="object-contain"
              />
            </Link>
            <div className="flex flex-col items-center">
              <Link
                href="/welcome"
                className="text-lg font-bold text-gray-900 hover:underline"
              >
                CDA Admin
              </Link>
              <span className="text-xs text-gray-500">
                Cambridge Driving Academy
              </span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Navigation Section */}
        <nav className="flex-1">
          <div className="space-y-1 px-4 py-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                    item.current
                      ? "bg-blue-100 text-blue-700 border-l-4 border-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <Icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0",
                      item.current ? "text-blue-700" : "text-gray-400"
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </div>

          <Separator />
        </nav>

        {/* Logout Section */}
        <div className="p-4 border-t border-gray-200">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                disabled={loading}
                className="w-full flex items-center justify-center space-x-2 text-red-600 border-red-200 cursor-pointer hover:bg-red-50 hover:text-red-700 hover:border-red-300"
              >
                <LogOut className="w-4 h-4" />
                <span>{loading ? "Logging out..." : "Logout"}</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to logout? You will need to sign in
                  again to access the admin panel.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Yes, Logout
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </>
  );
}
