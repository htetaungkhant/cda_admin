import Link from "next/link";

import { Construction, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CourseDetailsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-sm border-dashed border-2">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-16 h-16 bg-[#F8B624]/10 rounded-full flex items-center justify-center mb-4">
              <Construction className="h-8 w-8 text-[#F8B624]" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Course Details
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Coming Soon
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-gray-500 leading-relaxed">
              We&apos;re working hard to bring you detailed course information, 
              including course content, instructor details, pricing, and enrollment options.
            </p>
            
            <div className="pt-4">
              <Link href="/courses">
                <Button
                  variant="default"
                  className="bg-[#F8B624] hover:bg-[#F8B624]/90 text-black font-medium"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Courses
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
