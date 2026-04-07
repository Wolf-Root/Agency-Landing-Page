export default function MainBtn({ text }: { text: string; href?: string }) {
  return (
    <a className="py-2.5 px-5 cursor-pointer text-white text-center font-medium bg-accent-orange rounded-xl duration-300 hover:bg-accent-light">
      {text}
    </a>
  );
}
