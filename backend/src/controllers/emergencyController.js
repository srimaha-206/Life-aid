import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const emergencyConfigPath = path.resolve(__dirname, '../data/emergency-config.json');
const emergencyData = JSON.parse(fs.readFileSync(emergencyConfigPath, 'utf-8'));

export function getEmergencyContacts(req, res) {
  try {
    const { country } = req.query;

    if (country) {
      const found = emergencyData.countries.find(
        (c) =>
          c.code.toLowerCase() === country.toLowerCase() ||
          c.country.toLowerCase().includes(country.toLowerCase())
      );

      if (found) {
        return res.status(200).json({
          success: true,
          data: found
        });
      }
    }

    res.status(200).json({
      success: true,
      defaultCountry: emergencyData.defaultCountry,
      countries: emergencyData.countries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve emergency contact configuration.',
      error: error.message
    });
  }
}
