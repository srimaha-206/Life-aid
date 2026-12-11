import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hospitalsPath = path.resolve(__dirname, '../data/hospitals.json');
const hospitalsData = JSON.parse(fs.readFileSync(hospitalsPath, 'utf-8'));

export function getHospitals(req, res) {
  try {
    const { emergencyOnly, search, maxDistance } = req.query;
    let list = [...hospitalsData];

    if (emergencyOnly === 'true') {
      list = list.filter((h) => h.emergencyOpen24x7 === true);
    }

    if (search) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.type.toLowerCase().includes(q) ||
          h.address.toLowerCase().includes(q) ||
          h.availableServices.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (maxDistance) {
      const dist = parseFloat(maxDistance);
      if (!isNaN(dist)) {
        list = list.filter((h) => h.distanceKm <= dist);
      }
    }

    // Sort by distance ascending
    list.sort((a, b) => a.distanceKm - b.distanceKm);

    res.status(200).json({
      success: true,
      count: list.length,
      data: list
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve hospital directory.',
      error: error.message
    });
  }
}

export function getHospitalById(req, res) {
  try {
    const { id } = req.params;
    const hospital = hospitalsData.find(
      (h) => h.id.toLowerCase() === id.toLowerCase()
    );

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: `Hospital with ID '${id}' not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: hospital
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve hospital details.',
      error: error.message
    });
  }
}
