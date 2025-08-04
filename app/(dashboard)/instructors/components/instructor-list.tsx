'use client';

import React, { useState } from 'react';

import Image from 'next/image';

import { Edit, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Instructor } from '@/types/instructor';

import { InstructorFilter } from './instructor-filter';

interface InstructorListProps {
  initialInstructors: Instructor[];
}

export function InstructorList({ initialInstructors }: InstructorListProps) {
  const [filteredInstructors, setFilteredInstructors] = useState<Instructor[]>(initialInstructors);

  const handleFilterChange = (instructors: Instructor[]) => {
    setFilteredInstructors(instructors);
  };

  return (
    <>
      {/* Instructor Type Toggle */}
      <InstructorFilter 
        instructors={initialInstructors} 
        onFilterChange={handleFilterChange} 
      />

      {/* Instructors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredInstructors.map((instructor) => (
          <InstructorCard key={instructor.id} instructor={instructor} />
        ))}
        
        {/* Add Instructor Card */}
        <AddInstructorCard />
      </div>
    </>
  );
}

interface InstructorCardProps {
  instructor: Instructor;
}

function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="relative">
        {/* Instructor Image */}
        <div className="relative w-full h-48 bg-gray-200">
          <Image
            src={instructor.image.thumbnail || instructor.image.image}
            alt={instructor.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        </div>

        {/* Car Type Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            instructor.drivingMode === 'manual' 
              ? 'bg-orange-400 text-white' 
              : 'bg-blue-500 text-white'
          }`}>
            {instructor.drivingMode === 'manual' ? 'Manual' : 'Automatic'} Instructor
          </span>
        </div>
      </div>

      <CardContent className="p-4">
        {/* Instructor Name */}
        <h3 className="font-bold text-lg text-gray-900 mb-2">
          {instructor.name}
        </h3>

        {/* Driving Mode Badge */}
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-3 h-3 rounded-full ${
            instructor.drivingMode === 'manual' ? 'bg-orange-400' : 'bg-blue-500'
          }`}></div>
          <span className="text-sm font-medium text-gray-700">
            {instructor.drivingMode === 'manual' ? 'Manual' : 'Automatic'} Instructor
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            className={`flex-1 text-white font-medium py-2 rounded-lg ${
              instructor.drivingMode === 'manual'
                ? 'bg-orange-400 hover:bg-orange-500'
                : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            MODIFY PROFILE
            <Edit className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="px-3 border-gray-300 hover:bg-gray-50 rounded-lg"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>

        {/* Bookings Count */}
        {instructor.noOfBookings > 0 && (
          <div className="mt-3 text-sm text-gray-600">
            {instructor.noOfBookings} booking{instructor.noOfBookings !== 1 ? 's' : ''}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AddInstructorCard() {
  return (
    <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border-2 border-dashed border-orange-300 hover:border-orange-400 cursor-pointer group">
      <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-orange-400 group-hover:bg-orange-500 transition-colors duration-200 flex items-center justify-center mb-4">
          <Plus className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-orange-400 group-hover:text-orange-500 transition-colors duration-200">
          Add Instructor
        </h3>
        <p className="text-gray-600 mt-2 text-sm">
          Click to add a new driving instructor
        </p>
      </CardContent>
    </Card>
  );
}
