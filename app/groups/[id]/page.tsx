import TaskItem from "@/components/TaskItem";
import { getGroupById } from "@/lib/data";

export default async function GroupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const group = getGroupById(id);

  console.log(group);

  return (
    <div>
      <h1>{group?.name}</h1>

      <h2>{group?.subject}</h2>

      <h3>{group?.memberCount}</h3>

      <h2>Tasks</h2>

      <ul>
        {group?.tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}