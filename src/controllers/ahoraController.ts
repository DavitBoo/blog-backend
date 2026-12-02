import { Request, Response } from 'express';
import { prisma } from '../utils/prisma';
import { AhoraDataError, parseAhora } from '../utils/ahoraData';

const AHORA_ID = 1;

// GET /api/ahora (público)
export const getAhora = async (req: Request, res: Response): Promise<void> => {
  try {
    const ahora = await prisma.ahora.findUnique({ where: { id: AHORA_ID } });
    res.json({ datos: parseAhora(ahora?.datos), updatedAt: ahora?.updatedAt ?? null });
  } catch (error) {
    console.error('Error fetching ahora:', error);
    res.status(500).json({ error: 'No se pudo cargar "Ahora".' });
  }
};

// PUT /api/ahora (dashboard, auth)
export const updateAhora = async (req: Request, res: Response): Promise<void> => {
  // Sin datos no se guarda: vaciaría todos los bloques
  if (!req.body?.datos || typeof req.body.datos !== 'object') {
    res.status(400).json({ error: 'Faltan los datos de "Ahora".' });
    return;
  }

  try {
    const datos = parseAhora(req.body.datos);
    const ahora = await prisma.ahora.upsert({
      where: { id: AHORA_ID },
      update: { datos },
      create: { id: AHORA_ID, datos },
    });
    res.json({ datos, updatedAt: ahora.updatedAt });
  } catch (error) {
    if (error instanceof AhoraDataError) {
      res.status(400).json({ error: error.message });
      return;
    }
    console.error('Error updating ahora:', error);
    res.status(500).json({ error: 'No se pudo guardar "Ahora".' });
  }
};
