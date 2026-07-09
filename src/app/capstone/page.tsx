import { redirect } from 'next/navigation';

export default function Capstone() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#F5F6F7] mb-4">
        Финальный проект
      </h1>
      <p className="text-[#999DA5]">
        После прохождения всех тем здесь появится техническое задание на
        полноценный мини-проект, охватывающий весь современный стек React.
      </p>
    </div>
  );
}
