export default function SectionsTitle({ dis, title }: { dis: string; title: string }) {
  return (
    <div className="flex flex-col items-center gap-4 md:gap-5">
      <p className="text-[14px] font-bold text-grey-light tracking-[45%] uppercase">{dis}</p>
      <h2 className="text-4xl md:text-5xl lg:text-[52px] font-bold text-heading-dark">{title}</h2>
    </div>
  );
}
