type Props = {
  title: string;
};

export function TaskCard({ title }: Props) {
  return <div className="taskCardItem">{title}</div>;
}
