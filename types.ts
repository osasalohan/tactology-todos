export type TodoStatus = "todo" | "progress" | "complete";

export type Priority = "urgent" | "important" | "normal" | "low";

export type Todo = {
  id: number;
  name: string;
  date: Date;
  priority: Priority;
  status: TodoStatus;
};
