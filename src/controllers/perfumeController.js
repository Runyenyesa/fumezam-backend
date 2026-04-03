import { perfumes, scans } from "../data/perfumes.js";

function calculateSimilarityScore(input = [], reference = []) {
  if (!Array.isArray(input) || !Array.isArray(reference) || input.length !== reference.length) {
    return 0;
  }

  const totalDifference = input.reduce((sum, value, index) => {
    return sum + Math.abs(value - reference[index]);
  }, 0);

  const maxDifference = reference.length * 100;
  const score = Math.max(0, 100 - (totalDifference / maxDifference) * 100);

  return Math.round(score);
}

export function getHealth(req, res) {
  res.json({
    success: true,
    message: "Fumezam backend is running",
    timestamp: new Date().toISOString()
  });
}

export function getPerfumes(req, res) {
  const safePerfumes = perfumes.map(({ fingerprint, ...perfume }) => perfume);
  res.json({
    success: true,
    count: safePerfumes.length,
    data: safePerfumes
  });
}

export function getScans(req, res) {
  res.json({
    success: true,
    count: scans.length,
    data: scans
  });
}

export function matchPerfume(req, res) {
  const { sampleName = "Unnamed Sample", fingerprint } = req.body;

  if (!Array.isArray(fingerprint) || fingerprint.length !== 12) {
    return res.status(400).json({
      success: false,
      message: "fingerprint must be an array of 12 numeric values"
    });
  }

  const rankedMatches = perfumes
    .map((perfume) => {
      const similarity = calculateSimilarityScore(fingerprint, perfume.fingerprint);
      return {
        id: perfume.id,
        name: perfume.name,
        brand: perfume.brand,
        family: perfume.family,
        notes: perfume.notes,
        authenticity: perfume.authenticity,
        similarity,
        confidence: similarity
      };
    })
    .sort((a, b) => b.similarity - a.similarity);

  const topMatch = rankedMatches[0];

  return res.json({
    success: true,
    sampleName,
    topMatch,
    topThree: rankedMatches.slice(0, 3),
    message: topMatch.similarity >= 80 ? "High-confidence match found" : "Low-confidence result, needs review"
  });
}
