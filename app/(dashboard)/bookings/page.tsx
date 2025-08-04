import React from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Server Component with SSR data fetching
export default async function BookingsPage() {
  // In a real application, this would fetch data from your API/database
  // const bookings = await bookingService.getAllBookings();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
        <p className="text-gray-600 mt-2">
          Manage lesson bookings and scheduling
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Today&apos;s Lessons
            </CardTitle>
            <CardDescription>
              Scheduled for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">12</div>
            <p className="text-sm text-gray-500 mt-1">8 confirmed, 4 pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              This Week
            </CardTitle>
            <CardDescription>
              Total weekly bookings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">68</div>
            <p className="text-sm text-gray-500 mt-1">+8% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Pending
            </CardTitle>
            <CardDescription>
              Awaiting confirmation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">15</div>
            <p className="text-sm text-gray-500 mt-1">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              Completion Rate
            </CardTitle>
            <CardDescription>
              Lessons completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">96%</div>
            <p className="text-sm text-gray-500 mt-1">Excellent attendance</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent bookings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Recent Bookings</CardTitle>
          <CardDescription>Latest lesson bookings and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium">Sarah Johnson</h3>
                <p className="text-sm text-gray-600">Standard Package - Lesson 3</p>
                <p className="text-sm text-gray-500">Today at 2:00 PM</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                  Confirmed
                </span>
                <span className="text-sm font-medium">£28</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium">Michael Chen</h3>
                <p className="text-sm text-gray-600">Intensive Package - Lesson 8</p>
                <p className="text-sm text-gray-500">Tomorrow at 10:00 AM</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                  Pending
                </span>
                <span className="text-sm font-medium">£26</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium">Emma Wilson</h3>
                <p className="text-sm text-gray-600">Beginner Package - Lesson 1</p>
                <p className="text-sm text-gray-500">Tomorrow at 3:30 PM</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                  Confirmed
                </span>
                <span className="text-sm font-medium">£30</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium">James Smith</h3>
                <p className="text-sm text-gray-600">Standard Package - Lesson 6</p>
                <p className="text-sm text-gray-500">Wednesday at 11:00 AM</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                  Rescheduled
                </span>
                <span className="text-sm font-medium">£28</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium">Lisa Anderson</h3>
                <p className="text-sm text-gray-600">Intensive Package - Lesson 15</p>
                <p className="text-sm text-gray-500">Thursday at 9:00 AM</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                  Confirmed
                </span>
                <span className="text-sm font-medium">£26</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
