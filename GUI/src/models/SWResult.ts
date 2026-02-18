import { DNAChar, Mutation, MutationType } from "./Mutation";
class SWResult {
  /* The similarity score of the sequences */
  private score: number;
  /* The alignment start/end positions in each sequence */
  private ranges: number[][];
  /* The DNA strings being compared */
  private sequences: string[];
  /* The amino acids contained in those sequences */
  private aminoAcids: string[][];
  /* The mutations detected between the sequences */
  private mutations: Mutation[];
  /* The computed SmithWaterman result grid */
  private resultGrid: number[][];
  /* The runtime of the comparison, in miliseconds*/
  private runtimeMS: number;

  constructor(
    score: number,
    ranges: number[][],
    sequences: string[],
    aminoAcids: string[][],
    mutations: Mutation[],
    resultGrid: number[][],
    runtimeMS: number
  ) {
    this.score = score;
    this.ranges = ranges;
    this.sequences = sequences;
    this.aminoAcids = aminoAcids;
    this.mutations = mutations;
    this.resultGrid = resultGrid;
    this.runtimeMS = runtimeMS;
  }
}

function getSWPlaceholder(): SWResult {
  return new SWResult(
    42, //score
    [
      //ranges
      [0, 7],
      [0, 8],
    ],
    [
      //sequences
      "ACGTACTG",
      "ACGTTGCTG",
    ],
    [
      //amino acids
      ["Threonine", "Tyrosine"],
      ["Threonine", "Leucine", "Leucine"],
    ],
    [
      //mutations
      new Mutation(MutationType.Insertion, 4, DNAChar.GAP, DNAChar.T),
      new Mutation(MutationType.Substitution, 5, DNAChar.A, DNAChar.G),
    ],
    [
      //resultsGrid
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 2, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 4, 2, 0, 0, 0, 2, 0, 0],
      [0, 0, 2, 6, 4, 2, 2, 0, 1, 2],
      [0, 0, 0, 4, 8, 6, 4, 2, 2, 0],
      [0, 2, 0, 2, 6, 7, 5, 3, 1, 1],
      [0, 0, 4, 2, 4, 5, 6, 7, 5, 3],
      [0, 0, 2, 3, 4, 6, 4, 5, 9, 7],
      [0, 0, 0, 4, 2, 4, 8, 6, 7, 11],
    ],
    300 //runtime
  );
}

export { SWResult, getSWPlaceholder };
