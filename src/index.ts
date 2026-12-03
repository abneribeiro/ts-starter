export type Greeting = {
  readonly name: string;
  readonly excited?: boolean;
};

export function greet({ name, excited = false }: Greeting): string {
  const trimmed = name.trim();
  if (trimmed === "") throw new Error("name must not be empty");
  return `hello, ${trimmed}${excited ? "!" : "."}`;
}

if (import.meta.main) {
  console.log(greet({ name: Bun.argv[2] ?? "world" }));
}
