import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const conditionsPath = path.resolve(__dirname, '../data/conditions.json');
const conditionsData = JSON.parse(fs.readFileSync(conditionsPath, 'utf-8'));

export function getAllConditions(req, res) {
  try {
    const { category, search } = req.query;
    let results = [...conditionsData];

    if (category) {
      results = results.filter(
        (c) => c.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      const q = search.toLowerCase().trim();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q)
      );
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve medical conditions catalog.',
      error: error.message
    });
  }
}

export function getConditionById(req, res) {
  try {
    const { id } = req.params;
    const condition = conditionsData.find(
      (c) => c.id.toLowerCase() === id.toLowerCase()
    );

    if (!condition) {
      return res.status(404).json({
        success: false,
        message: `Condition with ID '${id}' was not found in catalog.`
      });
    }

    res.status(200).json({
      success: true,
      data: condition
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve condition details.',
      error: error.message
    });
  }
}
