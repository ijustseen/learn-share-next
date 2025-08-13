interface TeacherPageProps {
  params: {
    teacherId: string;
  };
}

export default function TeacherPage({ params }: TeacherPageProps) {
  return (
    <div>
      <h1>Преподаватель: {params.teacherId}</h1>
    </div>
  );
}
