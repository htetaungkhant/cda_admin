import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Server Component with SSR data fetching
export default async function ContactPage() {
  // In a real application, this would fetch data from your API/database
  // const inquiries = await contactService.getAllInquiries();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-600 mt-2">
          Manage customer inquiries and communications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              New Messages
            </CardTitle>
            <CardDescription>Unread inquiries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">8</div>
            <p className="text-sm text-gray-500 mt-1">Requires response</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Today&apos;s Inquiries
            </CardTitle>
            <CardDescription>Messages received today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">15</div>
            <p className="text-sm text-gray-500 mt-1">+3 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Response Time
            </CardTitle>
            <CardDescription>Average response time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">2.3h</div>
            <p className="text-sm text-gray-500 mt-1">Within SLA</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Satisfaction
            </CardTitle>
            <CardDescription>Customer satisfaction rate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">94%</div>
            <p className="text-sm text-gray-500 mt-1">Excellent rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Contact information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              Contact Information
            </CardTitle>
            <CardDescription>
              Cambridge Driving Academy contact details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-medium">📞</span>
                </div>
                <div>
                  <h3 className="font-medium">Phone</h3>
                  <p className="text-sm text-gray-600">+44 1223 123456</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 8AM-6PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-sm font-medium">✉️</span>
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-sm text-gray-600">
                    info@cambridgedrivingacademy.co.uk
                  </p>
                  <p className="text-sm text-gray-500">24/7 support</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 text-sm font-medium">
                    📍
                  </span>
                </div>
                <div>
                  <h3 className="font-medium">Address</h3>
                  <p className="text-sm text-gray-600">123 Hills Road</p>
                  <p className="text-sm text-gray-600">Cambridge, CB2 1AB</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              Business Hours
            </CardTitle>
            <CardDescription>When we&apos;re available to help</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Monday - Friday</span>
                <span className="text-sm text-gray-600">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Saturday</span>
                <span className="text-sm text-gray-600">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Sunday</span>
                <span className="text-sm text-gray-600">Closed</span>
              </div>
              <div className="pt-3 border-t">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Emergency</span>
                  <span className="text-sm text-gray-600">
                    24/7 Email Support
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent inquiries */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Recent Inquiries
          </CardTitle>
          <CardDescription>
            Latest customer messages and support requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium">Alex Thompson</h3>
                  <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                    Urgent
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Question about intensive course availability for next month
                </p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <button className="text-blue-600 text-sm hover:underline">
                Reply
              </button>
            </div>

            <div className="flex items-start justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium">Maria Garcia</h3>
                  <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                    Pending
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Requesting to reschedule lesson due to work commitment
                </p>
                <p className="text-xs text-gray-500">5 hours ago</p>
              </div>
              <button className="text-blue-600 text-sm hover:underline">
                Reply
              </button>
            </div>

            <div className="flex items-start justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium">David Park</h3>
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                    Resolved
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  Thank you for the excellent service and patient instruction
                </p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
              <button className="text-gray-400 text-sm">Closed</button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
