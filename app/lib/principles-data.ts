export interface Principle {
  number: string;
  title: string;
  statement: string;
}

export const builderPrinciples: Principle[] = [
  {
    number: "01",
    title: "LEARN BY DOING",
    statement:
      "I don't wait until I know everything before starting. I build, break, learn and iterate in the real world.",
  },
  {
    number: "02",
    title: "ADAPT FAST",
    statement:
      "I've moved between FPGA development, computer vision, embedded systems, web products and startup work depending on what the problem required.",
  },
  {
    number: "03",
    title: "MAKE COMPLEX THINGS SIMPLE",
    statement:
      "I care about being able to explain technical ideas clearly, even to people who aren't technical.",
  },
  {
    number: "04",
    title: "SOLVE UNDER PRESSURE",
    statement:
      "Building independently taught me how to keep moving when there isn't a predefined answer or existing playbook.",
  },
  {
    number: "05",
    title: "TAKE INITIATIVE",
    statement:
      "I don't wait to be told what the next step should be — if a system is missing or broken, I start architecting it.",
  },
  {
    number: "06",
    title: "BUILD WITH PEOPLE",
    statement:
      "I've worked with contributors, teams, organizations and clients across different kinds of hardware and software projects.",
  },
];
