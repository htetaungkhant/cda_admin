import { InstructorForm } from "../(components)/instructor-form";

export default function CreateInstructorPage() {
  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Create New Instructor
          </h1>
        </div>
      </div>

      {/* Form Component */}
      <InstructorForm />
    </div>
  );
}
