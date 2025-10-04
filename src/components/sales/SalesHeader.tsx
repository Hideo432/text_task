interface Props {
  timer: number;
  title: number;
}
export default function SalesHeader({ title, timer }: Props) {
  return (
    <header className="flex flex-col gap-[10px]">
      <p>{title}</p>
      <p>+{timer}+</p>
    </header>
  );
}
