import express from 'express';

import { upload } from '../../util/multerConfig';
import { LeafletController } from './leaflet.controller';

const router = express.Router();

router.post(
  '/',
  upload.single('leaflet'),
  LeafletController.createLeaflet
);
router.get('/', LeafletController.getAllLeaflets);
router.get('/:id', LeafletController.getLeafletById);
router.delete('/:id', LeafletController.deleteLeaflet);


export const leafletRoutes = router;
