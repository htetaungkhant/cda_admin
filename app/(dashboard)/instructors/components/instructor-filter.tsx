'use client';

import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { Instructor } from '@/types/instructor';

type DrivingMode = 'all' | 'manual' | 'automatic';

interface InstructorFilterProps {
  instructors: Instructor[];
  onFilterChange: (filteredInstructors: Instructor[]) => void;
}

export function InstructorFilter({ instructors, onFilterChange }: InstructorFilterProps) {
  const [activeFilter, setActiveFilter] = useState<DrivingMode>('all');

  const handleFilterChange = (mode: DrivingMode) => {
    setActiveFilter(mode);
    
    let filteredInstructors: Instructor[];
    if (mode === 'all') {
      filteredInstructors = instructors;
    } else {
      filteredInstructors = instructors.filter(instructor => instructor.drivingMode === mode);
    }
    
    onFilterChange(filteredInstructors);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 max-w-2xl">
      <Button
        variant={activeFilter === 'manual' ? 'default' : 'outline'}
        className={`flex-1 font-medium py-3 rounded-xl transition-colors duration-200 ${
          activeFilter === 'manual'
            ? 'bg-orange-400 hover:bg-orange-500 text-white'
            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
        onClick={() => handleFilterChange('manual')}
      >
        MANUAL INSTRUCTOR
      </Button>
      <Button
        variant={activeFilter === 'automatic' ? 'default' : 'outline'}
        className={`flex-1 font-medium py-3 rounded-xl transition-colors duration-200 ${
          activeFilter === 'automatic'
            ? 'bg-blue-500 hover:bg-blue-600 text-white'
            : 'border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
        onClick={() => handleFilterChange('automatic')}
      >
        AUTOMATIC INSTRUCTOR
      </Button>
    </div>
  );
}
