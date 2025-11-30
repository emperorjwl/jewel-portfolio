interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 mb-10 md:mb-20">
      <p className="text-3xl sm:text-6xl md:text-7xl lg:text-6xl font-bold text-white">
        {title}
        <span className="text-red">.</span>
        <span className="h-1 w-24 block bg-gradient-to-r from-red-600 via-red-600/50 to-[#0d0d0d]/0"></span>
      </p>
    </div>
  );
}
