export interface Jumpscare {
  id: string;
  title: string;
  caption: string;
}

export const jumpscares: Jumpscare[] = [
  {
    id: "jumpscare-reflection",
    title: "YOU TURNED AROUND",
    caption: "The reflection turned first.",
  },
  {
    id: "jumpscare-observer",
    title: "SIGNAL INTERRUPTED",
    caption: "It has been standing there the whole time.",
  },
];

export function getJumpscare(
  jumpscareId: string,
): Jumpscare | undefined {
  return jumpscares.find((jumpscare) => jumpscare.id === jumpscareId);
}
