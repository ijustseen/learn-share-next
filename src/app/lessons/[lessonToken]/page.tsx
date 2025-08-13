interface LessonPageProps {
  params: {
    lessonToken: string;
  };
}

export default function LessonPage({ params }: LessonPageProps) {
  return (
    <div>
      <h1>Урок: {params.lessonToken}</h1>
    </div>
  );
}
