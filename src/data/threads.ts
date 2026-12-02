export type Thread = {
  id: string;
  title: string;
  description?: string;
  tag: string;
};

export const threads: Thread[] = [
  {
    id: "godot",
    title: "Godot Engine",
    description: "",
    tag: "Godot Engine",
  },
  {
    id: "hardware",
    title: "硬件电路",
    description: "",
    tag: "硬件",
  },
  {
    id: "embedded",
    title: "嵌入式",
    description: "STM32和外设驱动",
    tag: "嵌入式",
  },
];
