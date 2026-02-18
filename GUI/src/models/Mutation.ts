enum MutationType {
  Deletion = "deletion",
  Insertion = "insertion",
  Substitution = "substitution",
}
enum DNAChar {
  A = "A",
  C = "C",
  T = "T",
  G = "G",
  GAP = "-",
}
class Mutation {
  private type: MutationType;
  private position: number;
  private charA: DNAChar;
  private charB: DNAChar;

  constructor(
    type: MutationType,
    position: number,
    charA: DNAChar,
    charB: DNAChar,
  ) {
    this.type = type;
    this.position = position;
    this.charA = charA;
    this.charB = charB;
  }
}

export { Mutation, MutationType, DNAChar };
